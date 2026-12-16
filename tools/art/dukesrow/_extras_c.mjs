// Dukes' Row extras C: columns (5, at floor, up to 130) and light fixtures (2, wall, { img, flames }: mounted at the default 48 their flames
// burn at 74..78 over the floor).
//   ex_vermic_pier       ~32x120  a gate pier of vermiculated rustication (long and short blocks, V joints), a moulded base and a cornice cap
//   ex_corinth_pilaster  ~26x126  a stucco pilaster: Attic base, a fluted shaft cabled in its lower third, a dull gilt Corinthian capital
//   ex_treillage_column  ~28x118  a column built of green-painted lath trellis (front laths lit, back laths dark, the wall through the lozenges),
//                                 a trellis base and capital; a jasmine climbs it, a few white flowers
//   ex_lamp_column       ~26x128  a cast-iron lamp column on a honey pedestal: gilt bands, a fluted shaft, a glazed lantern with a crown (flames)
//   ex_banded_column     ~30x128  the French order: a honey drum column banded with carved gilt rings at each joint, on a pedestal, a Tuscan
//                                 capital carrying a dull gilt pine-cone finial
//   ex_candle_sconce     ~28x36   a single-branch bras de lumiere: a small gilt wall cartouche, one S-scrolled arm, a drip pan and cup,
//                                 a candle in the cup inside a clear glass hurricane shade (a still flame painted, and flagged: flames)
//   ex_lantern_crook     ~34x36 [88]  a gilt iron crook: a wall plate, an arm that curls over like a shepherd's crook, a scrolled brace under it;
//                                 a small glazed lantern hung on two links from the crook's end (flames)
import { D, lift, FL, STONE, GILT_TOP, SETTLE_PEEL, Img, Shape, render, H, idx, lerp, cylTone, LS, CR, GILT, GLINT, BOLE, LIV, IR, GR, LF, BK, WD, HL, DP, BN, WX, GG, MO, ST, TRG, VG,
  hl, vl, rc, over, line, blk, lathe, mould, vermic, rustic, bossage, giltStroke, cscroll, curlEnd, spiral, shell, chips, mossAt, coachLamp, trail } from './_extras_kit.mjs';

// ---- a vermiculated gate pier
const pier = (img) => { const F = 121, x0 = 2, w = 28, R = LS, b = 4;
  mould(img, x0 - 1, F - 6, w + 2, 'TtFFFf', R, b); mould(img, x0, F - 8, w, 'Td', R, b);
  rustic(img, x0 + 1, F - 104, w - 2, 96, R, b, { ch: 12, seed: 3, inset: 2 });
  mould(img, x0 - 2, F - 113, w + 4, 'TFFGdk', R, b); mould(img, x0 - 1, F - 116, w + 2, 'TF', R, b); mould(img, x0 + 2, F - 120, w - 4, 'TFFd', R, b);
  chips(img, [[x0 + 4, F - 3, 3], [x0 + w - 6, F - 40]], R, b); mossAt(img, x0 - 1, F - 113, 5); mossAt(img, x0 + 3, F - 8, 6); };

// ---- a Corinthian pilaster in stucco with a gilt capital
const pilaster = (img) => { const F = 125, cx = 13, R = LS, b = 4, sw = 18, x0 = cx - sw / 2;
  mould(img, cx - 12, F - 5, 24, 'TFFFd', R, b); mould(img, cx - 11, F - 8, 22, 'tFd', R, b); mould(img, cx - 10, F - 10, 20, 'kT', R, b);
  const S0 = F - 10, S1 = F - 106;
  for (let y = S1; y < S0; y++) for (let i = 0; i < sw; i++) { const f = (i - 1) % 4, cabled = y > S0 - 32; let t = b;
    if (i === 0) t = b - 1; else if (i === sw - 1) t = b + 1; else if (f === 0) t = b + 1; else if (f === 1 || f === 2) t = cabled ? (f === 1 ? b : b + 1) : (f === 1 ? b - 2 : b - 1); else t = b;
    if (y < S1 + 2 && f > 0 && f < 3) t = b - 2; img.px(x0 + i, y, idx(R, t)); }
  for (let i = 1; i < sw - 1; i++) if ((i - 1) % 4 === 1 || (i - 1) % 4 === 2) img.px(x0 + i, S0 - 32, idx(R, b - 2));
  // the capital: an astragal, two rows of acanthus (leaves of dull gilt curling out at the tips), volutes at the corners, a concave abacus
  const C = S1; mould(img, cx - 10, C - 2, 20, 'Gg', R, b);
  for (const [row, n, hgt, wid] of [[0, 4, 6, 5], [1, 3, 9, 6]]) for (let k = 0; k < n; k++) { const lx = cx - (n * wid) / 2 + k * wid + wid / 2 - 0.5, ly = C - 2 - row * 4;
    for (let j = 0; j < hgt; j++) { const hw = (wid / 2) * Math.sin(((j + 1) / (hgt + 1)) * Math.PI * 0.9 + 0.2); for (let i = Math.round(lx - hw); i < Math.round(lx + hw); i++) { const u = (i + 0.5 - (lx - hw)) / (2 * hw); img.px(i, ly - j, GILT[j === hgt - 1 ? 3 : u > 0.6 ? 2 : u < 0.25 ? 0 : 1]); } }
    img.px(Math.round(lx) + 1, ly - hgt, GILT[2]); }
  for (const s of [-1, 1]) giltStroke(img, curlEnd([[cx + s * 4, C - 13], [cx + s * 8, C - 14], [cx + s * 11, C - 12], [cx + s * 11, C - 10]], 1.6, 1, 0.3, s > 0 ? 1 : -1), 1, GILT, 1);
  for (let j = 0; j < 3; j++) for (let i = -12 + (j === 1 ? 1 : 0); i < 12 - (j === 1 ? 1 : 0); i++) img.px(cx + i, C - 18 + j, j === 0 ? GILT[i > 4 ? 3 : 2] : j === 1 ? GILT[1] : GILT[0]);
  rc(img, cx - 1, C - 17, 3, 2, GILT[2]); img.px(cx + 1, C - 17, GLINT);
  for (const [x, y] of [[cx - 7, C - 7], [cx - 6, C - 7]]) img.px(x, y, GR[3]);       // moss in the leaves
  chips(img, [[x0 + 3, F - 40], [x0 + 12, F - 75, 3]], R, b); };

// ---- a treillage column: green-painted laths in lozenges over a turned form, a trellis base and capital; jasmine climbing
const treillage = (img) => { const F = 117, cx = 14, R = TRG;
  // the base: a square trellis box (a frame and a saltire), the shaft (entasis), the capital: a flared cup of laths, a square abacus
  const box = (x, y, w, h) => { for (let i = 0; i < w; i++) { img.px(x + i, y, R[3]); img.px(x + i, y + h - 1, R[1]); } for (let j = 0; j < h; j++) { img.px(x, y + j, R[1]); img.px(x + w - 1, y + j, R[3]); } line(img, x + 1, y + 1, x + w - 2, y + h - 2, R[2]); line(img, x + w - 2, y + 1, x + 1, y + h - 2, R[3]); };
  box(cx - 11, F - 12, 22, 12); hl(img, cx - 12, F - 13, 24, R[4]); hl(img, cx - 12, F - 14, 24, R[2]);
  const S0 = F - 14, S1 = F - 96, hwAt = (y) => 6.5 + 1.2 * Math.sin(((S0 - y) / (S0 - S1)) * Math.PI * 0.85);
  for (let y = S1; y < S0; y++) { const hw = hwAt(y); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), z = (u - 0.5) * 2, p = Math.asin(Math.max(-1, Math.min(1, z))) * 4.2;
      const fr = ((y + p * 2 + 400) % 6 + 6) % 6, bk = ((y - p * 2 + 400) % 6 + 6) % 6; let c = 0;
      if (fr < 1) c = R[u > 0.55 ? 4 : u > 0.25 ? 3 : 2]; else if (bk < 1) c = R[1]; if (x === Math.round(cx - hw) || x === Math.round(cx + hw) - 1) c = R[x > cx ? 3 : 1];
      if (c) img.px(x, y, c); } }
  for (const y of [S0 - 1, Math.round((S0 + S1) / 2), S1]) { const hw = hwAt(y); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { img.px(x, y, R[x > cx + 2 ? 4 : 3]); img.px(x, y + 1, R[1]); } }
  for (let j = 0; j < 8; j++) { const hw = 7 + j * 0.6; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) if ((x + j) % 3 === 0 || j === 7 || x === Math.round(cx - hw) || x === Math.round(cx + hw) - 1) img.px(x, S1 - 1 - j, R[j === 7 ? 4 : (x > cx ? 3 : 2)]); }
  hl(img, cx - 12, S1 - 10, 24, R[4]); hl(img, cx - 12, S1 - 9, 24, R[2]); hl(img, cx - 11, S1 - 8, 22, R[1]);
  // the jasmine: a stem winding up the west side and over the front, small leaves, white flowers in threes
  trail(img, [[cx - 9, F - 14], [cx - 7, F - 30], [cx - 3, F - 44], [cx - 8, F - 58], [cx - 5, F - 72], [cx + 2, F - 84], [cx + 6, F - 98]], { seed: 4, R: [LF[3], GR[3], GR[4]] });
  // the flowers: five-petalled stars 3 px across (petals lit on the north and east, shaded west and south), in loose threes
  const star = (x, y) => { img.px(x, y, BN[2]); img.px(x, y - 1, BN[3]); img.px(x + 1, y, BN[3]); img.px(x - 1, y, BN[1]); img.px(x, y + 1, BN[1]); };
  for (const [x, y] of [[cx - 4, F - 40], [cx - 1, F - 43], [cx - 9, F - 60], [cx - 6, F - 63], [cx + 3, F - 86], [cx + 6, F - 89], [cx - 6, F - 26], [cx - 9, F - 73]]) star(x, y); };

// ---- a cast-iron lamp column
const lampCol = (img) => { const F = 127, cx = 13, R = LS, b = 4;
  mould(img, cx - 9, F - 4, 18, 'tFFf', R, b); for (let j = F - 20; j < F - 4; j++) for (let i = 0; i < 14; i++) img.px(cx - 7 + i, j, idx(R, b + (i === 13 ? 1 : i === 0 ? -1 : 0))); mould(img, cx - 9, F - 23, 18, 'TFd', R, b);
  chips(img, [[cx - 4, F - 10, 3]], R, b);
  const S0 = F - 23, S1 = F - 96;
  lathe(img, cx, [[S0 - 10, 3], [S0 - 8, 4.4], [S0 - 4, 5.4], [S0 - 2, 6], [S0, 6.4]], IR, 2, { smooth: true });
  lathe(img, cx, [[S0 - 6, 4.6], [S0 - 5, 5]], GILT, 1);
  lathe(img, cx, [[S1 + 5, 2.2], [S0 - 10, 3]], IR, 2, { tone: (x, y, u) => (u > 0.25 && u < 0.8 && (x - cx + 20) % 2 === 1 ? -1 : 0) });
  for (const y of [F - 60, F - 61]) lathe(img, cx, [[y, 3.6], [y + 1, 3.6]], GILT, 1);
  lathe(img, cx, [[S1, 5], [S1 + 2, 4], [S1 + 4, 2.6], [S1 + 5, 2.4]], GILT, 1);
  const fl = coachLamp(img, cx, S1, { lit: true, w: 13, h: 17 });
  return [fl]; };

// ---- a gilt-banded garden column (the French order)
const banded = (img) => { const F = 127, cx = 15, R = LS, b = 4;
  mould(img, cx - 12, F - 5, 24, 'tFFFf', R, b); bossage(img, cx - 10, F - 25, 20, 20, R, b, { ch: 10, seed: 6 }); mould(img, cx - 12, F - 29, 24, 'TFGd', R, b);
  mould(img, cx - 9, F - 32, 18, 'tFd', R, b);
  const S0 = F - 32, S1 = F - 104, hw = (y) => 6.6 - ((S0 - y) / (S0 - S1)) * 1.2;
  lathe(img, cx, [[S1, hw(S1)], [S0, hw(S0)]], R, b);
  for (let y = S0 - 13; y > S1 + 4; y -= 13) { const w = hw(y) + 1.2; for (let j = 0; j < 4; j++) for (let x = Math.round(cx - w); x < Math.round(cx + w); x++) { const u = (x + 0.5 - (cx - w)) / (2 * w), leaf = (x + (j > 1 ? 1 : 0)) % 3 === 0; img.px(x, y + j, GILT[Math.max(0, Math.min(3, 1 + cylTone(u) + (j === 0 ? 1 : j === 3 ? -1 : 0) - (leaf && j > 0 && j < 3 ? 1 : 0)))]); } }
  lathe(img, cx, [[S1 - 6, 8], [S1 - 4, 8], [S1 - 3, 6.6], [S1 - 1, 5.8], [S1, 5.4]], R, b);
  lathe(img, cx, [[S1 - 9, 6], [S1 - 7, 6]], R, b);
  lathe(img, cx, [[F - 126, 0.6], [F - 125, 1.6], [F - 122, 3.2], [F - 119, 3.6], [F - 117, 2.6], [F - 116, 1.6], [F - 115, 3], [F - 114, 3]], GILT, 1, { tone: (x, y) => ((x + y) % 3 === 0 && y < F - 116 ? -1 : 0) });
  img.px(cx + 2, F - 121, GLINT);
  for (const [x, l] of [[cx + 3, 6], [cx - 4, 4]]) for (let j = 0; j < l; j++) over(img, x, S1 + 1 + j, idx(R, 3));
  mossAt(img, cx - 11, F - 29, 5); };

// ---- a gilt girandole of three candles
const sconce = (img) => { const fl = [];
  // a bras de lumiere: ONE gilt arm out of a small wall cartouche, holding a candle in a cup inside a glass hurricane shade (so the draught
  // of the street door never puts it out). The cartouche: a rolled oval with a shell at its head and a drop under it
  const bx = 6;
  for (let y = 13; y < 30; y++) for (let x = bx - 3; x <= bx + 3; x++) { const u = (x + 0.5 - bx - 0.5) / 3.6, v = (y + 0.5 - 21.5) / 8.6, d = u * u + v * v; if (d > 1) continue;
    img.px(x, y, d > 0.62 ? GILT[(u > 0.1 || v < -0.5) ? 3 : 1] : GILT[u > 0.2 ? 2 : 1]); }
  for (let y = 17; y < 27; y++) img.px(bx, y, GILT[0]);
  shell(img, bx + 0.5, 14, 9, 5, GILT, 1);
  lathe(img, bx + 0.5, [[30, 1.8], [32, 1.4], [33, 1.8], [35, 0.8]], GILT, 1);
  // the arm: an S-scroll from the cartouche's waist out and up to the cup, a leaf on its turn, a little curl braced under it
  giltStroke(img, [[bx + 3, 25], [bx + 7, 28], [bx + 12, 27], [bx + 15, 24], [bx + 16, 22]], 2, GILT, 2);
  giltStroke(img, curlEnd([[bx + 9, 28], [bx + 9, 31], [bx + 11, 32]], 1.5, 0.9, 0.35), 1, GILT, 1);
  img.px(bx + 11, 26, GILT[3]); img.px(bx + 12, 25, GILT[2]); img.px(bx + 10, 25, GILT[1]);
  // the drip pan and the cup; the candle (dim ivory wax, a run down its shaded side) and a still flame on its wick
  const cx = 22, pan = 21;
  for (let i = -5; i <= 5; i++) { img.px(cx + i, pan, GILT[i > 1 ? 3 : 2]); img.px(cx + i, pan + 1, GILT[i > 2 ? 2 : i < -3 ? 0 : 1]); }
  for (let i = -2; i <= 2; i++) { img.px(cx + i, pan - 1, GILT[i > 0 ? 3 : 1]); img.px(cx + i, pan - 2, GILT[i > 0 ? 2 : 1]); }
  for (let j = 3; j <= 8; j++) { img.px(cx - 1, pan - j, WX[0]); img.px(cx, pan - j, WX[1]); img.px(cx + 1, pan - j, WX[1]); } img.px(cx - 1, pan - 5, WX[1]);
  const fr = ['.1.', '.2.', '232', '343', '.3.']; fr.forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] !== '.') img.px(cx - 1 + i, pan - 9 - fr.length + j, FL[+r[i]]); });
  fl.push([cx, pan - 10]);
  // the hurricane shade: a tall tulip of clear glass seated in the cup, its rims caught by the moon on the east and warmed by the flame within
  const prof = (y) => (y < 4 ? 3 : y < 6 ? 2.5 : y < 9 ? 3.2 : y < 18 ? 4.2 : 3.4);
  for (let y = 2; y < pan - 2; y++) { const hw = prof(y), xl = Math.round(cx - hw), xr = Math.round(cx + hw);
    img.px(xl, y, y === 2 ? WX[0] : GG[0]); img.px(xr, y, y === 2 ? WX[2] : y > 8 && y < 16 ? WX[2] : WX[1]); if (y > 9 && y < 15) img.px(xr - 1, y, GG[1]); }
  hl(img, cx - 2, 2, 5, WX[1]);
  return fl; };

// ---- a lantern on a gilt crook
const crook = (img) => { const fl = [];
  // the wall plate, the arm out and over in a crook, the scrolled brace under it
  // (the plate ends level with the lantern's foot; the piece is anchored with its lowest edge 88 over the floor, clear over his head)
  rc(img, 1, 2, 3, 34, IR[2]); vl(img, 3, 2, 34, IR[3]); hl(img, 1, 2, 3, IR[4]); for (const y of [5, 31]) { img.px(2, y, IR[5]); img.px(2, y + 1, IR[1]); }
  giltStroke(img, curlEnd([[3, 8], [12, 8], [22, 7], [28, 5], [31, 8], [30, 12]], 2, 0.6, 0.45, 1), 2, GILT, 2);
  giltStroke(img, curlEnd([[3, 34], [5, 27], [9, 19], [13, 13], [16, 10]], 2.2, 0.95, 0.3), 2, GILT, 1);
  giltStroke(img, curlEnd([[4, 25], [7, 25], [9, 22]], 1.6, 0.9, 0.3), 1, GILT, 1);
  // two links and a ring from the crook's end; the lantern: a pyramidal hood, a glazed lit body, a cup
  const lx = 29; for (const [y, o] of [[13, 0], [15, 1]]) { img.px(lx + o, y, IR[4]); img.px(lx + o, y + 1, IR[2]); }
  const top = 17; for (let j = 0; j < 4; j++) for (let i = -1 - j; i <= 1 + j; i++) img.px(lx + i, top + j, j === 0 ? GILT[2] : IR[i > 0 ? 3 : 2]); hl(img, lx - 5, top + 4, 11, GILT[2]); img.px(lx + 5, top + 4, GILT[3]);
  for (let j = 0; j < 11; j++) for (let i = -4; i <= 4; i++) { const edge = Math.abs(i) === 4, d = Math.hypot(i, j - 6); img.px(lx + i, top + 5 + j, edge ? IR[i > 0 ? 3 : 1] : i === 0 ? IR[2] : d < 2 ? GG[2] : d < 3.6 ? GG[1] : GG[0]); }
  hl(img, lx - 4, top + 16, 9, GILT[1]); hl(img, lx - 3, top + 17, 7, GILT[0]); img.px(lx, top + 18, GILT[1]);
  fl.push([lx, top + 11]); return fl; };

export const ITEMS = [
  D('ex_vermic_pier', 'vermiculated gate pier', 'floor', 32, 122, pier, { settle: STONE }),
  D('ex_corinth_pilaster', 'stucco Corinthian pilaster with a gilt capital', 'floor', 26, 126, pilaster, { settle: STONE }),
  D('ex_treillage_column', 'treillage column with a jasmine', 'floor', 28, 118, treillage),
  D('ex_lamp_column', 'cast-iron lamp column with a lantern', 'floor', 26, 128, lampCol, { settle: STONE }),
  D('ex_banded_column', 'gilt-banded garden column with a pine finial', 'floor', 30, 128, banded, { settle: STONE }),
  D('ex_candle_sconce', 'gilt bras de lumiere with a hurricane glass', 'wall', 30, 38, sconce, { settle: GILT_TOP }),
  lift(D('ex_lantern_crook', 'lantern on a gilt crook bracket', 'wall', 36, 40, crook), 88),
];
