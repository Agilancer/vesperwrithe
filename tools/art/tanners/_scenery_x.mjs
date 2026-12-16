// Tanners' Steps scenery: WALL pieces 7 to 11 (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
import { mk, item, lift, over, redye, blob, Shape, board, pole, bar, block, bolt, ring, link, chain, hook, nail, path, rope, twine, drip, run, crust, hide, hidePoly, hank, skein, shade, step,
  H, idx, cl, OL, WD, EA, BK, I, CP, CPP, GL, PL, GD, ST, LS, LM, FL, GR, LF, HL, DP, FC, GB, RB, RG, BN, DT, ZR, LE, CU, MO, CL } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_watch_board
// the Lantern Watch's call-board: a round-headed board painted oxblood in a tarred black frame, the Watch's device (its great lantern: ring,
// hood, a barred pane, the pan) painted on it in lime white and flaking; the watchman's rattle hangs by its thong from a nail at its foot (the
// frame of two slats with the clapper in its slot, the ratchet cog, the turned handle), to call the Watch out
const watchBoard = () => mk(30, 50, (img) => {
  const x0 = 2, y0 = 1, w = 21, h = 30, cx = x0 + 10;
  const inB = (x, y, m = 0) => { if (x < x0 + m || x >= x0 + w - m || y >= y0 + h - m) return false; if (y >= y0 + 7) return true; const dx = (x + 0.5 - (cx + 0.5)) / (w / 2 - m), dy = (y + 0.5 - (y0 + 7)) / (7 - m * 0.8); return dx * dx + dy * dy <= 1; };
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (!inB(x, y)) continue; const fr = !inB(x, y, 2); let c;
    if (fr) c = BK[(!inB(x, y - 1) || !inB(x + 1, y)) ? 4 : !inB(x - 1, y) || !inB(x, y + 1) ? 1 : 2];
    else { const g = H(x >> 1, y >> 2, 5); c = CP[(!inB(x, y - 1, 2) || !inB(x + 1, y, 2)) ? 2 : (!inB(x - 1, y, 2)) ? 0 : g > 0.84 ? 0 : 1]; }
    img.px(x, y, c); }
  for (const [x, y] of [[x0 + 2, y0 + h - 3], [x0 + w - 4, y0 + h - 3], [cx, y0 + 1]]) bolt(img, x, y, I, 2);
  // the device: a bold lantern in lime white, flaked where the rain runs
  const G = ['...xxx...', '...x.x...', '...xxx...', '..xxXxx..', '.xxxxXXx.', 'xxxxxxxXx', '.x.....x.', '.x.x.x.x.', '.x.....x.', '.xxxxxxx.', '.x.x.x.x.', '.x.....x.', '.x.x.x.x.', '.x.....x.', 'xxxxxxxxx', '.xxxxxxx.', '...xxx...'];
  G.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; const X = cx - 4 + i, Y = y0 + 6 + j; if (H(X >> 1, (Y + 1) >> 1, 13) > 0.84 && j > 3) continue; img.px(X, Y, LM[ch === 'X' ? 3 : i > 5 ? 2 : j > 12 ? 1 : 2]); } });
  for (let j = 7; j < 13; j++) for (let i = -2; i <= 2; i++) { const X = cx + i, Y = y0 + 6 + j; if (img.get(X, Y) === CP[1] || img.get(X, Y) === CP[0]) img.px(X, Y, j > 9 && Math.abs(i) < 2 ? CP[2] : CP[1]); }
  // the nail and the rattle, hung beside the board's foot: thong, the frame of two slats with the clapper in its slot, the toothed cog, the handle
  const rx = x0 + w + 2, ry = y0 + h - 10; nail(img, x0 + w - 3, ry - 3); twine(img, [[x0 + w - 1, ry - 2], [rx + 1, ry - 2], [rx, ry]], LE, 2);
  for (let j = 0; j < 10; j++) { img.px(rx - 2, ry + j, WD[2]); img.px(rx - 1, ry + j, WD[3]); img.px(rx, ry + j, j > 0 && j < 8 ? EA[0] : WD[3]); img.px(rx + 1, ry + j, WD[3]); img.px(rx + 2, ry + j, WD[4]); }
  for (let j = 2; j < 8; j++) img.px(rx, ry + j, j > 3 ? WD[4] : WD[3]);
  for (let i = -2; i <= 2; i++) img.px(rx + i, ry, WD[i > 0 ? 5 : 4]);
  const cg = ry + 10; for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) { if (Math.abs(i) === 2 && (j === 0 || j === 4)) continue; img.px(rx + i, cg + j, I[(i > 0 || j === 0) ? 4 : j === 4 || i < -1 ? 2 : 3]); }
  for (const [x, y] of [[rx - 3, cg + 1], [rx + 3, cg + 1], [rx - 3, cg + 3], [rx + 3, cg + 3], [rx, cg - 1]]) img.px(x, y, I[x > rx ? 4 : 2]); img.px(rx, cg + 2, I[1]);
  for (let j = 0; j < 7; j++) { img.px(rx - 1, cg + 5 + j, WD[j === 6 ? 2 : 3]); img.px(rx, cg + 5 + j, WD[j === 2 ? 5 : 4]); } img.px(rx - 1, cg + 8, WD[2]); img.px(rx, cg + 8, WD[3]);
  return []; });

// ------------------------------------------------------------ sw_tally_slate
// a square of roof slate reused as the pit-tally: hung on a nail through one hole at the top (its old peg hole beside it, empty), square
// cut, one corner broken off and a crack running from the break; chalked (dim, rubbed) with three pit marks across the top and five-bar
// tallies of hides under them, one tally rubbed out with a thumb; a stub of chalk hangs on a string from the nail
const tallySlate = () => mk(28, 40, (img) => {
  const x0 = 1, y0 = 3, w = 24, h = 22;
  const inS = (x, y) => x >= x0 && x < x0 + w && y >= y0 && y < y0 + h && x - x0 + (y0 + h - 1 - y) >= 5;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (!inS(x, y)) continue; let t = 2; if (!inS(x, y - 1)) t = 4; else if (!inS(x + 1, y)) t = 3; else if (!inS(x - 1, y) || !inS(x, y + 1)) t = 1;
    else { const g = H(x >> 2, (y + (x >> 3)) >> 1, 7); if (g > 0.85) t = 3; else if (g < 0.1) t = 1; } img.px(x, y, ST[t]); }
  // the broken corner's fresh edge a step paler; the crack running from it up and across
  for (let k = 0; k < 5; k++) over(img, x0 + k, y0 + h - 5 + k, ST[3]);
  for (const [x, y] of path([[x0 + 2, y0 + 17], [x0 + 4, y0 + 16], [x0 + 6, y0 + 15]]).map((p) => [Math.round(p[0]), Math.round(p[1])])) { over(img, x, y, ST[0]); over(img, x, y + 1, ST[3]); }
  // the nail through the hole at the top, and the old peg hole beside it, empty
  img.px(x0 + 11, y0 + 2, ST[0]); img.px(x0 + 12, y0 + 2, ST[0]);
  for (const [x, y] of [[x0 + 4, y0 + 2], [x0 + 5, y0 + 2], [x0 + 4, y0 + 3]]) img.px(x, y, ST[0]); img.px(x0 + 5, y0 + 3, ST[1]);
  // chalk, a step dimmer (dry, half rubbed): three pit marks (a ring, a ring and a bar, a ring and two bars), then four-and-a-slash tallies
  const ch = (x, y, c = BN[0]) => over(img, x, y, c);
  [x0 + 3, x0 + 10, x0 + 17].forEach((px, k) => { for (const [dx, dy] of [[0, 0], [1, 0], [2, 1], [2, 2], [1, 3], [0, 3], [-1, 2], [-1, 1]]) ch(px + dx, y0 + 5 + dy, dx > 0 && dy < 2 ? BN[1] : BN[0]);
    for (let b = 0; b < k; b++) for (let j = 0; j < 4; j++) ch(px + 4 + b * 2, y0 + 5 + j); });
  const tally = (x, y, n) => { for (let s = 0; s < Math.min(4, n); s++) for (let j = 0; j < 5; j++) ch(x + s * 2, y + j, j === 0 ? BN[1] : BN[0]); if (n >= 5) for (let k = 0; k < 9; k++) ch(x - 1 + k, y + 4 - Math.floor(k / 2), BN[1]); };
  tally(x0 + 4, y0 + 10, 5); tally(x0 + 14, y0 + 10, 3); tally(x0 + 9, y0 + 16, 5);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (H(i >> 1, j, 3) > 0.35) ch(x0 + 18 + i, y0 + 16 + j, j === 1 ? BN[0] : ST[3]);        // a tally rubbed out
  // the chalk on its string from the nail, round the slate's east edge
  twine(img, [[x0 + 12, y0 + 1], [x0 + 18, y0], [x0 + 23, y0 + 3], [x0 + 25, y0 + 10], [x0 + 25, y0 + 30]], RG, 3);
  for (const [x, y, c] of [[24, 0, 1], [25, 0, 2], [24, 1, 1], [25, 1, 2], [24, 2, 0], [25, 2, 1]]) img.px(x0 + x, y0 + 31 + y, BN[c]);
  nail(img, x0 + 11, y0 + 1);                                                                                         // the nail, over the string's knot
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
  for (let x = x0; x <= x1; x++) for (let y = top; y < tongue(x); y++) { const f = Math.sin((x - x0) * 2 * Math.PI / 8.5 + 0.8 + Math.sin((x - x0) / 4.3) * 0.9 + (y - top) * 0.02 * Math.sin(x / 3)), u = (x - x0) / (x1 - x0);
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
// that kicks the dye-waste clear of the wall; leaks at the sockets stain the glaze, lime has bearded the lip; under the shoe the wall is
// stained a dull plum where the madder waste splashes back, and at the foot of the wall a dark wet patch with a lime tide-line (nothing
// falls: no drops, nothing red near the walking line)
const wasteSpout = () => mk(26, 72, (img) => {
  const cx = 9, wd = 7;
  // the wall hole: a dressed stone surround pointed with lime, the dark of the hole showing round the pipe
  for (let j = 0; j < 7; j++) for (let i = -6; i <= 6; i++) { if (Math.abs(i) + Math.abs(j - 3) * 1.3 > 8) continue; const edge = Math.abs(i) + Math.abs(j - 3) * 1.3 > 6.4; img.px(cx + i, j, edge ? LM[j < 3 || i > 3 ? 2 : 1] : DP[0]); }
  // the pipe lengths, the sockets standing proud
  const pipe = (y0, y1) => { for (let y = y0; y < y1; y++) for (let i = 0; i < wd; i++) { const u = (i + 0.5) / wd; let t = 3 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u > 0.7 && u < 0.86 ? 1 : u >= 0.86 ? 0 : 0); if (u > 0.55 && u < 0.72 && H(y >> 2, 1, 3) > 0.5) t += 1; img.px(cx - 3 + i, y, LS[cl(t, 0, 6)]); } };
  const sock = (y) => { for (let j = 0; j < 4; j++) for (let i = -1; i <= wd; i++) { const u = (i + 1.5) / (wd + 2); img.px(cx - 3 + i, y + j, LS[cl(3 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u > 0.7 ? 1 : 0) + (j === 0 ? 1 : j === 3 ? -1 : 0), 0, 6)]); } };
  pipe(2, 46); sock(2); sock(24);
  for (let y = 6; y < 44; y += 3) { const X = cx - 1 + Math.floor(H(y, 2, 6) * 4), Y = y + Math.floor(H(y, 3, 6) * 2); if (H(y, 4, 6) > 0.45) { over(img, X, Y, LS[X > cx ? 5 : 4]); over(img, X + 1, Y, LS[X > cx ? 5 : 4]); } }
  // leaks under the socket: the glaze darkened in a run
  shade(img, cx - 1, 28, 3, 9, 1); shade(img, cx, 37, 2, 4, 1); crust(img, cx - 3, 27, 7, 2, 2, 0.5, LM);
  // holdfasts: an iron band round the pipe, its ears nailed to the wall
  for (const y of [14, 35]) { for (let i = -2; i <= wd + 1; i++) { img.px(cx - 3 + i, y, I[i > wd - 2 ? 4 : 3]); img.px(cx - 3 + i, y + 1, I[1]); } bolt(img, cx - 6, y, I, 2); bolt(img, cx + 5, y, I, 2); }
  // the shoe: the last length bends out and down to the east, its lip cut square
  pole(img, cx + 0.5, 45, cx + 7.5, 51, wd, LS, 3);
  for (let k = 0; k < 6; k++) { const X = cx + 9 + Math.round(k * 0.55) - 2, Y = 49 + k - 3; img.px(X, Y, LS[1]); img.px(X + 1, Y, LS[0]); }
  crust(img, cx + 3, 50, 9, 4, 7, 0.55, LM); crust(img, cx + 9, 48, 4, 4, 3, 0.6, LM);
  return []; }, (img) => {
  // painted after the outline, so they lie ON the wall as stains, not as objects: the splash-back under the shoe, a dull plum fan, freshest
  // at the lip, its foot ragged in broad steps (no drip legs), stopping well clear of the floor (its lowest row is 13 px over it)
  const cx = 9, sx = cx + 10, st = (x, y) => { const dx = x + 0.5 - sx - (y - 52) * 0.25, j = y - 52; if (j < 0 || j > 6) return false; const hw = 3 + j * 0.4; if (Math.abs(dx) > hw) return false;
    const q = dx / hw; return j <= 2 + Math.round((1 - q * q) * 3.4 + H(Math.floor((x - sx + 8) / 2), 4, 9) * 1.2); };
  for (let y = 52; y <= 58; y++) for (let x = sx - 6; x <= sx + 8; x++) { if (!st(x, y) || img.a(x, y)) continue; const e = !st(x - 1, y) || !st(x + 1, y) || !st(x, y + 1);
    img.px(x, y, CPP[e ? 0 : y < 55 && x > sx ? 2 : 1]); }
  // the wet patch at the wall's foot: dark earth, low and wide, its top ragged, a pale lime tide-line where it dried back
  const wp = (x, y) => { if (y > 71 || x < 4 || x > 25) return false; const top = 67 - Math.round(Math.sin((x - 4) * Math.PI / 21) * 2.5 + (H(x >> 1, 6, 4) - 0.5) * 2); return y >= top; };
  for (let y = 60; y <= 71; y++) for (let x = 4; x <= 25; x++) { if (!wp(x, y) || img.a(x, y)) continue; const tl = !wp(x, y - 1), ed = !wp(x - 1, y) || !wp(x + 1, y);
    img.px(x, y, tl ? LM[0] : ed ? EA[2] : y > 69 ? EA[1] : H(x >> 2, y >> 1, 8) > 0.6 ? EA[2] : EA[1]); }
});

// ------------------------------------------------------------ sw_pit_tools
// the handlers' tools racked on two forked wall hooks: the pit-hook (a long ash pole with a forged spike and back-hook in a ferrule) on the
// upper crooks, the plunger (a pierced oak head on its pole, for stirring the liquor) on the lower; between them the wooden hide tongs hang
// from a nail by their strap, jaws down
const pitTools = () => mk(72, 36, (img) => {
  // the tongs first (behind the poles): two oak arms pivoted on an iron pin, a leather strap at the head
  twine(img, [[35, 3], [34, 6], [35, 9]], LE, 2); nail(img, 34, 2);
  // the jaws bow apart below the pivot and close again at their iron-shod tips: the oval of a pair of tongs, not two sticks
  for (let y = 9; y < 34; y++) { const s = y < 14 ? 0 : Math.round(3.4 * Math.sin(Math.PI * (y - 14) / 20)), tip = y > 29;
    img.px(33 - s, y, tip ? I[1] : WD[y < 13 ? 3 : 2]); img.px(34 - s, y, tip ? I[3] : WD[3]); img.px(36 + s, y, tip ? I[3] : WD[3]); img.px(37 + s, y, tip ? I[4] : WD[4]); }
  img.px(35, 33, I[2]);                                                                                         // the jaws' teeth meeting
  bolt(img, 34, 12, I, 3); img.px(35, 12, I[3]); img.px(36, 12, I[4]);
  // the hooks: a spiked plate, an upper and a lower crook
  for (const hx of [16, 56]) { block(img, hx - 1, 2, 4, 15, I, 1, { hi: 1 }); bolt(img, hx, 4, I, 2); bolt(img, hx, 13, I, 2);
    for (const y of [6, 18]) { for (let i = 0; i < 4; i++) { img.px(hx + 3 + i, y + 1, I[3]); img.px(hx + 3 + i, y + 2, I[1]); } img.px(hx + 6, y, I[4]); img.px(hx + 6, y - 1, I[3]); } }
  // the pit-hook: ash pole across the upper crooks, iron ferrule, a spike forward and a back-hook curling up
  pole(img, 10, 5, 70, 5, 3, WD, 3, { grain: true, seed: 3 }); img.px(70, 4, WD[3]); img.px(70, 5, WD[2]); img.px(70, 6, WD[1]);
  block(img, 8, 4, 4, 3, I, 2, { hi: 1 }); bolt(img, 9, 4, I, 3);                                                     // the ferrule
  for (let x = 1; x < 8; x++) { img.px(x, 5, I[x < 3 ? 3 : 4]); img.px(x, 4, x > 3 ? I[3] : 0); } img.px(0, 5, I[2]); img.px(1, 4, 0); img.px(2, 4, 0); img.px(3, 4, 0);
  for (const [x, y, c] of [[7, 7, 2], [6, 8, 2], [5, 9, 3], [5, 10, 3], [6, 11, 3], [7, 11, 4], [8, 11, 4], [9, 10, 4], [9, 9, 5], [8, 8, 3]]) img.px(x, y, I[c]);
  // the plunger: a shorter pole across the lower crooks, a pierced oak head hanging off its west end
  pole(img, 12, 17, 66, 17, 3, WD, 2, { grain: true, seed: 8 }); img.px(66, 16, WD[2]); img.px(66, 17, WD[1]);
  block(img, 1, 13, 12, 10, WD, 2, { hi: 2 }); for (let j = 1; j < 10; j++) img.px(6, 13 + j, WD[1]);
  for (const x of [3, 8, 10]) for (let j = 0; j < 5; j++) { img.px(x, 15 + j, EA[0]); if (j < 4) img.px(x, 16 + j - 1, EA[j === 0 ? 1 : 0]); }
  bar(img, 13, 15, 2, 5, 2); shade(img, 1, 21, 12, 2, 1); for (const [x, y] of [[2, 21], [5, 22], [10, 21]]) { over(img, x, y, LM[1]); over(img, x + 1, y, LM[2]); }
  return []; });

export const ITEMS = [
  lift(item('sw_watch_board', 'The Lantern Watch\'s call-board: a round-headed oxblood board in a tarred black frame, the Watch\'s great-lantern device painted on it in flaking lime white; the watchman\'s rattle (slats, clapper, cog, handle) hung by its thong from a nail beside its foot', 'wall', watchBoard), 44),
  lift(item('sw_tally_slate', 'A square of roof slate reused as the pit-tally, hung on a nail through a hole at its top (an old empty peg hole beside it), one corner broken off and cracked: three pit marks and five-bar tallies of hides in dim rubbed chalk, one rubbed out, a stub of chalk on a string', 'wall', tallySlate), 50),
  lift(item('sw_green_banner', 'The Steps\' guard banner: forest-green wool sleeved over a turned crossbar, hung on two cords from a forged arm with a scrolled brace, its foot in three tongues; the tanner\'s two-handled fleshing knife over a pegged-out hide in undyed wool', 'wall', greenBanner), 72),
  lift(item('sw_waste_spout', 'A salt-glazed stoneware waste pipe out of a lime-pointed wall hole, two socketed lengths in iron holdfasts, a shoe kicking the waste clear; leak stains at the socket, lime bearding the lip, the wall under the shoe stained a dull plum by the madder waste, a dark wet patch with a lime tide-line at its foot', 'wall', wasteSpout), 0),
  lift(item('sw_pit_tools', 'The handlers\' tools racked on two forked wall hooks: the pit-hook (an ash pole with a forged spike and back-hook) and the plunger (a pierced oak head on a pole, limed), with the wooden hide tongs hung jaws-down from a nail between', 'wall', pitTools), 50),
];
