// Dukes' Row, floor scenery part D (roster in _scenery_a.mjs): the mansions' furniture, gilt, plum velvet and lacquer.
//  sf_fauteuil  sf_tabouret  sf_porter_chair  sf_longcase  sf_commode  sf_console_oranges  sf_pole_screen  sf_daybed  sf_bird_cage  sf_folding_screen
import { mk, item, lathe, solid, block, moulding, moss, streak, crack, giltLine, bead, giltV, giltBall, cabriole, velvet, fringe,
  limb, arcBar, spline, stroke, scrollPts, wire, bar, lit, band, up, dn, idx, cylTone, H, cl, lerp, tp,
  LS, CR, LM, GD, BZ, IR, CP, GV, ST, LF, GR, BK, WD, FS, DT, FC, BN, DP, RB, HL, EA, MS, CD, BOX, GILT, BOLE } from './_scenery_kit.mjs';

const volute = (img, cx, cy, r, a0, turns, dir, R, b, w = 1) => wire(img, scrollPts(cx, cy, r, r * 0.28, a0, turns, dir, 40), R, b, w);
// a carved gilt member: a band of gilt along a polyline, w thick, lit on the side toward the moon, its crevice side dark
const giltStroke = (img, pts, w = 2, o = {}) => stroke(img, pts, w, (c) => GILT[cl((o.b ?? 2) + (c === w - 1 ? 1 : c === 0 && w > 1 ? -1 : 0), 0, 3)], o);
// a small carved shell (rocaille) of gilt, ribs fanned up from (cx, cy)
function shell(img, cx, cy, r, o = {}) { for (let j = -r; j <= 1; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j * 1.1); if (d > r + 0.3) continue; const a = Math.atan2(j, i), rib = Math.floor((a + 4) / 0.6) & 1; img.px(cx + i, cy + j, GILT[cl(2 + (i - j > 1 ? 1 : 0) - rib, 0, o.max ?? 3)]); } }

// ---------------------------------------------------------------- 24 a gilt fauteuil, seen square
const fauteuil = () => mk(30, 42, (img) => {
  const yb = 41, cx = 15;
  // the cabriole legs and the carved seat rail with a shell in its serpentine apron
  cabriole(img, 5, 31, yb - 31, -1, GILT, 2, { w: 3.6 }); cabriole(img, 24.5, 31, yb - 31, 1, GILT, 2, { w: 3.6 });
  for (const x of [4, 5, 6, 23, 24, 25]) img.px(x, yb, GILT[0]);
  for (let x = 3; x <= 26; x++) { const sag = Math.round(Math.sin(((x - 3) / 23) * Math.PI) * 1.6); for (let j = 0; j < 3 + sag; j++) img.px(x, 28 + j, GILT[cl(2 + (j === 0 ? 1 : 0) - (j === 2 + sag ? 1 : 0) + (x === 26 ? 1 : 0) - (x === 3 ? 1 : 0), 0, 3)]); }
  shell(img, cx, 32, 2);
  // the seat: a stuffed plum velvet squab, rubbed bald along its front edge
  velvet(img, 4, 22, 22, 6, { b: 2, buttons: false, wear: 0.45, seed: 3 });
  // the back: a carved gilt cartouche frame round a velvet panel, a shell on its crest
  const bx0 = 6, bx1 = 24, by0 = 3, by1 = 22, inside = (x, y) => { const u = (x + 0.5 - cx) / ((bx1 - bx0) / 2), v = (y + 0.5 - (by0 + by1) / 2) / ((by1 - by0) / 2); return Math.pow(Math.abs(u), 2.6) + Math.pow(Math.abs(v), 2.2) <= 1; };
  for (let y = by0 - 1; y <= by1; y++) for (let x = bx0 - 1; x <= bx1; x++) { if (!inside(x, y)) continue; const edge = !inside(x - 2, y) || !inside(x + 2, y) || !inside(x, y - 2) || (!inside(x, y + 2) && y < by1 - 1);
    if (edge) { const lt = (!inside(x + 2, y) && x > cx) || (!inside(x, y - 2) && y < 10); img.px(x, y, GILT[lt ? 3 : x < cx - 4 ? 1 : 2]); }
    else { const v = (y - by0) / (by1 - by0); img.px(x, y, idx(CP, 2 + (v < 0.12 ? 1 : 0) + (x > cx + 4 ? 1 : x < cx - 5 ? -1 : 0) + (H(x >> 1, y >> 1, 7) < 0.08 ? 1 : 0))); } }
  shell(img, cx, by0, 3); img.px(cx, by0 - 4, GILT[3]);
  // the arms: a padded manchette on a gilt arm that sweeps from the back and down on a scroll to the front rail
  for (const [x, d] of [[3, -1], [26, 1]]) { giltStroke(img, [[x + d * -2, 16], [x, 17], [x + d * 0.5, 21], [x, 26], [x - d * 0.3, 28]], 2); volute(img, x + d * 0.8, 17.2, 1.6, d > 0 ? 0 : Math.PI, 0.9, d > 0 ? -1 : 1, GILT, 2);
    for (let i = 0; i < 4; i++) img.px(x - d * (1 + i), 15, CP[i === 0 ? 3 : 2]); }
  // the gilt rubbed to its bole on the arm fronts and the knees
  for (const [x, y] of [[3, 18], [26, 19], [5, 33], [24, 34]]) img.px(x, y, BOLE[1]);
});

// ---------------------------------------------------------------- 25 a velvet tabouret
const tabouret = () => mk(26, 18, (img) => {
  const yb = 17;
  // the back pair of legs seen between the front ones, a step darker; the front pair; the rail
  for (const x of [8, 18]) for (let y = 11; y <= yb; y++) img.px(x, y, GILT[y > yb - 2 ? 0 : 1]);
  cabriole(img, 4, 10, yb - 10, -1, GILT, 2, { w: 3 }); cabriole(img, 21.5, 10, yb - 10, 1, GILT, 2, { w: 3 }); for (const x of [3, 4, 21, 22]) img.px(x, yb, GILT[0]);
  // the cushion: tufted plum velvet, a gilt bullion fringe all round its edge
  velvet(img, 2, 2, 22, 7, { b: 2, sp: 5, seed: 4, wear: 0.3 }); for (let x = 3; x < 23; x++) img.px(x, 1, CP[4]);
  fringe(img, 2, 9, 22, 3, { b: 2 });
});

// ---------------------------------------------------------------- 26 a hall porter's hooded chair
const porterChair = () => mk(36, 66, (img) => {
  const yb = 65, cx = 18, x0 = 4, x1 = 31, ay = 16, r = (x1 - x0) / 2;
  // the hood: plum leather over an arch, its dark hollow, the buttoned back inside it
  const inHood = (x, y) => { if (x < x0 || x > x1 || y > 44) return false; if (y >= ay) return true; const dx = x + 0.5 - cx, dy = y + 0.5 - ay; return dx * dx + dy * dy <= (r + 0.5) * (r + 0.5); };
  const inHollow = (x, y) => { if (x < x0 + 4 || x > x1 - 4 || y > 44) return false; if (y >= ay + 2) return true; const dx = x + 0.5 - cx, dy = y + 0.5 - (ay + 2); return dx * dx + dy * dy <= (r - 3.5) * (r - 3.5); };
  for (let y = 0; y <= 44; y++) for (let x = 0; x < 36; x++) { if (!inHood(x, y)) continue;
    if (inHollow(x, y)) { const depth = y < ay + 8 ? 0 : 1; img.px(x, y, (x - cx + y) % 6 === 0 && y > ay + 4 && (x + y) % 4 === 0 ? CP[1] : depth ? CP[0] : DP[1]); continue; }
    const dx = x + 0.5 - cx, dy = y + 0.5 - ay, a = y < ay ? Math.atan2(dy, dx) : (x > cx ? 0 : Math.PI), s = Math.cos(a) * 0.6 - Math.sin(a) * 0.8, edge = !inHood(x - 1, y) || !inHood(x + 1, y) || !inHood(x, y - 1);
    img.px(x, y, idx(CP, 2 + (s > 0.5 ? 1 : s < -0.3 ? -1 : 0) + (edge && s > 0 ? 1 : 0))); }
  // gilt nails close along the hood's front edge (every 3 px), a split in the leather showing the horsehair
  for (let k = 0; k <= 26; k++) { const t = k / 26, a = Math.PI + t * Math.PI, X = Math.round(cx + Math.cos(a) * (r - 1.8) - 0.5), Y = Math.round(ay + Math.sin(a) * (r - 1.8)); if (k % 2 === 0) img.px(X, Y, GILT[Math.cos(a) > 0 ? 3 : 2]); }
  for (const x of [x0 + 2, x1 - 2]) for (let y = ay + 2; y < 44; y += 3) img.px(x, y, GILT[x > cx ? 3 : 2]);
  for (let j = 0; j < 6; j++) { img.px(x0 + 1, 26 + j, RB[2 + (j & 1)]); img.px(x0 + 2, 27 + j, RB[1]); }
  // the squab inside, the seat rail; the oak base with a coal drawer and its two brass pulls, bun feet
  velvet(img, x0 + 4, 38, x1 - x0 - 7, 5, { b: 1, buttons: false, seed: 6 });
  block(img, x0 - 1, 44, x1 - x0 + 3, 3, WD, 3, { chips: false });
  block(img, x0, 47, x1 - x0 + 1, 15, WD, 2, { chips: false, damp: 2 });
  for (let y = 49; y < 59; y++) { img.px(x0 + 3, y, WD[1]); img.px(x1 - 3, y, WD[3]); } for (let x = x0 + 3; x <= x1 - 3; x++) { img.px(x, 49, WD[1]); img.px(x, 59, WD[3]); }
  for (const px of [x0 + 8, x1 - 8]) { img.px(px - 1, 53, BZ[4]); img.px(px, 53, BZ[5]); img.px(px + 1, 53, BZ[4]); img.px(px - 1, 54, BZ[3]); img.px(px + 1, 54, BZ[3]); img.px(px, 55, BZ[3]); }
  for (const x of [x0 + 1, x1 - 4]) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(x + i, 62 + j, idx(WD, 2 + (i === 3 ? 1 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0)));
});

// ---------------------------------------------------------------- 27 a plum-lacquer longcase clock, stopped
const longcase = () => mk(24, 84, (img) => {
  const yb = 83, cx = 12, LQ = (x, y, w, h, b, o) => block(img, x, y, w, h, CP, b, { chips: false, ...o });
  // the plinth on bracket feet, the trunk with its long door and the lenticle, the waist mouldings
  LQ(2, 70, 20, 11, 2, { damp: 0 }); for (const x of [2, 18]) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(x + i, 81 + j, idx(CP, 1 + (i === 3 ? 1 : 0) - (j === 2 ? 1 : 0)));
  moulding(img, 1, 68, 22, [2, 1, -1], CP, 2); giltLine(img, 3, 72, 18, 1, { b: 2 });
  LQ(4, 36, 16, 32, 2);
  for (let y = 38; y < 66; y++) { img.px(6, y, CP[1]); img.px(17, y, CP[3]); } for (let x = 6; x <= 17; x++) { img.px(x, 38, CP[1]); img.px(x, 66, CP[3]); }
  for (let y = 39; y < 66; y++) for (let x = 7; x < 17; x++) img.px(x, y, idx(CP, 2 + (x > 14 ? 1 : 0)));
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(cx + i, 58 + j, i * i + j * j > 2 ? GILT[i - j > 0 ? 3 : 1] : DP[1]); img.px(cx, 58, GILT[2]);
  // gilt chinoiserie on the door: a little clipped tree in a tub, a bridge and a bird going off
  for (const [x, y, t] of [[11, 44, 2], [12, 43, 3], [12, 44, 2], [11, 45, 1], [12, 45, 2], [13, 45, 2], [12, 46, 1], [12, 47, 1], [11, 48, 1], [12, 48, 2], [13, 48, 1], [8, 51, 1], [9, 50, 2], [10, 50, 2], [11, 51, 1], [15, 41, 2], [16, 40, 1]]) img.px(x, y, GILT[t]);
  moulding(img, 2, 32, 20, [2, 1, 0, -1], CP, 2);
  // the hood: its glazed door over a break-arch dial, gilt spandrels, colonnettes, a swan-neck pediment and three ball finials
  LQ(2, 10, 20, 22, 2);
  for (const x of [3, 20]) { giltV(img, x, 12, 18, 1, { b: x > cx ? 3 : 2 }); img.px(x, 11, GILT[3]); img.px(x, 30, GILT[2]); }
  const dl = 6, dr = 17, dt = 14, db = 28; for (let y = dt; y <= db; y++) for (let x = dl; x <= dr; x++) img.px(x, y, (x === dl || y === db) ? ST[3] : x === dr || y === dt ? ST[5] : ST[4]);
  for (let y = dt - 4; y < dt; y++) for (let x = dl; x <= dr; x++) { const dx = x + 0.5 - (dl + dr + 1) / 2, dy = y + 0.5 - dt; if (dx * dx + dy * dy <= 30) img.px(x, y, ST[dy * 0.8 - dx * 0.6 > 1 ? 3 : 5]); }
  for (const [x, y] of [[dl, dt], [dr - 1, dt], [dl, db - 1], [dr - 1, db - 1]]) { img.px(x, y, GILT[2]); img.px(x + 1, y + (y === dt ? 1 : -1) * 0 , GILT[1]); }
  const dc = [12, 22]; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, X = Math.round(dc[0] + Math.cos(a) * 4.4 - 0.5), Y = Math.round(dc[1] + Math.sin(a) * 4.4 - 0.5); img.px(X, Y, ST[k % 3 === 0 ? 1 : 2]); }
  for (let i = 0; i < 4; i++) img.px(dc[0] - 1 - Math.round(i * 0.7), dc[1] - 1 - i, DP[0]); for (let i = 0; i < 3; i++) img.px(dc[0] + i, dc[1] - 1, DP[0]);
  img.px(12, 11, ST[1]); img.px(12, 12, ST[2]);
  moulding(img, 1, 8, 22, [2, 1, -1], CP, 2);
  wire(img, [[3, 7], [6, 5], [9, 4], [10, 6]], CP, 3, 2); wire(img, [[21, 7], [18, 5], [15, 4], [14, 6]], CP, 3, 2);
  for (const [x, y] of [[3, 4], [12, 2], [20, 4]]) { giltBall(img, x + 0.5, y + 0.5, 1.6); img.px(x, y + 2, GILT[1]); }
});

// ---------------------------------------------------------------- 28 an ormolu-mounted bombe commode
const commode = () => mk(48, 34, (img) => {
  const yb = 33, x0 = 3, x1 = 44;
  // the bombe carcass: plum lacquer, swelling (lit high, dark low), its sides curving out
  for (let y = 5; y <= 26; y++) { const v = (y - 5) / 21, sw = Math.round(Math.sin(v * Math.PI) * 1.4); for (let x = x0 - sw; x <= x1 + sw; x++) { let t = 2 + (v < 0.2 ? 1 : v > 0.75 ? -1 : 0); if (x >= x1 + sw - 1) t += 1; if (x <= x0 - sw) t -= 1; img.px(x, y, idx(CP, t)); } }
  // two drawers, each in a gilt fillet, two ormolu bail handles apiece (no lock: a commode, not a chest)
  for (const [ya, yb2] of [[7, 15], [17, 25]]) { for (let x = x0 + 2; x <= x1 - 2; x++) { img.px(x, ya, GILT[x > 24 ? 2 : 1]); img.px(x, yb2, GILT[1]); img.px(x, yb2 + 1, CP[0]); } for (let y = ya; y <= yb2; y++) { img.px(x0 + 2, y, GILT[1]); img.px(x1 - 2, y, GILT[2]); }
    for (const hx of [x0 + 10, x1 - 10]) { const hy = (ya + yb2) >> 1; for (const [dx, dy, t] of [[-2, -1, 2], [-1, -1, 3], [0, -1, 3], [1, -1, 3], [2, -1, 2], [-2, 0, 1], [2, 0, 2], [-2, 1, 1], [-1, 2, 2], [0, 2, 2], [1, 2, 2], [2, 1, 2]]) img.px(hx + dx, hy + dy, GILT[t]); } }
  // ormolu chutes on the shoulders, a rocaille cartouche at the apron, scroll feet with dark sabots
  for (const [x, d] of [[x0, 1], [x1, -1]]) { giltStroke(img, [[x, 5], [x + d * 1, 9], [x, 13], [x - d * 0.5, 17]], 2); volute(img, x + d * 1.6, 6.5, 1.6, d > 0 ? Math.PI : 0, 0.9, d > 0 ? 1 : -1, GILT, 2); }
  for (let x = x0 + 4; x <= x1 - 4; x++) { const t = (x - x0 - 4) / (x1 - x0 - 8), dd = Math.round(Math.sin(t * Math.PI) * 2.6); for (let j = 0; j <= dd; j++) img.px(x, 27 + j, idx(CP, 1 - (j === dd ? 1 : 0))); }
  shell(img, 23, 29, 3);
  for (const [x, d] of [[x0 + 1, -1], [x1 - 1, 1]]) { cabriole(img, x, 26, yb - 26, d, CP, 2, { w: 3.4 }); for (let i = -1; i <= 1; i++) { img.px(x + d + i, yb, GILT[0]); img.px(x + d + i, yb - 1, GILT[1]); } }
  // the top: a slab of grey stone with a moulded edge, a ring left by a wet glass, a crack
  for (let x = x0 - 2; x <= x1 + 2; x++) { img.px(x, 1, ST[x > 30 ? 6 : 5]); img.px(x, 2, ST[4]); img.px(x, 3, ST[3]); img.px(x, 4, ST[1]); }
  for (const x of [14, 15, 16]) img.px(x, 1, ST[4]); crack(img, 33, 1, 3, 4);
});

// ---------------------------------------------------------------- 29 a gilt console with a bowl of oranges
const consoleOranges = () => mk(42, 48, (img) => {
  const yb = 47, cx = 20.5, top = 11;
  // the scrolled legs: an S-scroll each, knee out at the top, curled in at the foot; a stretcher with a gilt basket at its middle
  for (const [x, d] of [[5, -1], [36, 1]]) { giltStroke(img, [[x, top + 9], [x + d * 2, top + 14], [x + d * 0.5, top + 22], [x - d * 1.2, top + 29], [x - d * 0.4, top + 34]], 3); volute(img, x + d * 1.8, top + 11, 2, d > 0 ? Math.PI : 0, 0.9, d > 0 ? 1 : -1, GILT, 2);
    volute(img, x - d * 1.6, yb - 2, 1.8, d > 0 ? 0 : Math.PI, 0.9, d > 0 ? -1 : 1, GILT, 1, 2); }
  giltStroke(img, [[7, yb - 9], [14, yb - 7], [cx, yb - 6], [27, yb - 7], [34, yb - 9]], 2);
  for (const [dx, dy, t] of [[-2, -3, 2], [-1, -3, 3], [0, -3, 3], [1, -3, 3], [2, -3, 2], [-2, -2, 1], [-1, -2, 2], [0, -2, 2], [1, -2, 3], [2, -2, 2], [-1, -1, 1], [0, -1, 2], [1, -1, 2]]) img.px(Math.round(cx) + dx, yb - 6 + dy, GILT[t]);
  // the carved frieze under the top with a shell cartouche hanging from its middle
  for (let x = 4; x <= 37; x++) for (let j = 0; j < 5; j++) img.px(x, top + 3 + j, GILT[cl(2 + (j === 0 ? 1 : 0) - (j === 4 ? 1 : 0) + ((x + j) % 4 === 0 && j > 0 && j < 4 ? -1 : 0) + (x === 37 ? 1 : 0), 0, 3)]);
  shell(img, Math.round(cx), top + 11, 4); for (const x of [5, 36]) img.px(x, top + 5, BOLE[1]);
  // the stone top (grey brecciated), its moulded edge lit, at belt height
  for (let x = 1; x <= 40; x++) { img.px(x, top, ST[x > 28 ? 6 : 5]); img.px(x, top + 1, ST[4]); img.px(x, top + 2, ST[2]); } for (const x of [9, 10, 22, 31]) img.px(x, top + 1, ST[3]);
  // the bowl: white porcelain on a foot, a gilt rim; a pyramid of oranges in it with a sprig of box on top, one gone soft and grey
  for (let x = 15; x <= 26; x++) { const t = (x - 15) / 11, d = Math.round(Math.sin(t * Math.PI) * 2.4); for (let j = 0; j <= d; j++) img.px(x, 7 + j, idx(LM, 2 + (x > 22 ? 1 : x < 17 ? -1 : 0) - (j === d ? 1 : 0))); img.px(x, 7, GILT[x > 22 ? 3 : 2]); }
  for (let x = 18; x <= 23; x++) { img.px(x, 10, LM[x > 21 ? 2 : 1]); }
  const orange = (ox, oy, rot) => { for (let j = -2; j <= 1; j++) for (let i = -2; i <= 1; i++) { if ((i === -2 || i === 1) && (j === -2 || j === 1)) continue; const l = (i + 0.5) * 0.48 - (j + 0.5) * 0.62; img.px(ox + i, oy + j, rot ? (l > 0.4 ? LM[1] : DT[2 + (l > 0 ? 1 : 0)]) : FS[cl(5 + (l > 0.6 ? 1 : l < -0.5 ? -1 : 0), 0, 6)]); } };
  [[17, 6], [21, 6], [25, 6], [19, 3], [23, 3], [21, 0.5]].forEach(([x, y], k) => orange(x, Math.round(y) + 1, k === 2));
  for (const [x, y, t] of [[21, -0.5, 3], [22, -1, 4], [20, -1, 3]]) img.px(x, Math.round(y) + 1, GR[t]);
});

// ---------------------------------------------------------------- 30 a pole screen: grey silk worked in gold with the gilded key
const poleScreen = () => mk(24, 62, (img) => {
  const yb = 61, cx = 12;
  // the tripod: three carved legs scrolling out to the floor (the middle one toward us), dark at the toes
  for (const [x1, d] of [[3, -1], [21, 1]]) giltStroke(img, [[cx, 47], [cx + d * 3, 52], [cx + d * 6.5, 57], [x1, yb - 1]], 2); giltStroke(img, [[cx + 0.5, 48], [cx + 0.5, yb - 1]], 2);
  for (const x of [2, 3, 21, 22, 12, 13]) img.px(x, yb, GILT[0]);
  // the pole, a turned knob on its top, the clamp on it
  for (let y = 4; y < 48; y++) { img.px(cx, y, GILT[2]); img.px(cx + 1, y, GILT[3]); } giltBall(img, cx + 1, 2.4, 1.9); lathe(img, cx + 1, 44, 48, (y) => 1.6 + (y - 44) * 0.6, (x, y, l) => idx(GILT, 2 + band(l)));
  // the shield: a gilt frame with a shaped head round grey silk, a key worked in gold thread on it; the silk faded and torn at one corner
  const sx0 = 3, sx1 = 21, sy0 = 12, sy1 = 40, inS = (x, y) => { if (x < sx0 || x > sx1 || y < sy0 || y > sy1) return false; const u = (x + 0.5 - (sx0 + sx1 + 1) / 2) / ((sx1 - sx0 + 1) / 2); if (y < sy0 + 4) return Math.abs(u) <= 0.55 + (y - sy0) * 0.12; if (y > sy1 - 7) return Math.abs(u) <= 1 - Math.pow((y - (sy1 - 7)) / 7.5, 1.6); return true; };
  for (let y = sy0; y <= sy1; y++) for (let x = sx0; x <= sx1; x++) { if (!inS(x, y)) continue; const edge = !inS(x - 1, y) || !inS(x + 1, y) || !inS(x, y - 1) || !inS(x, y + 1); if (edge) { img.px(x, y, GILT[(!inS(x + 1, y) || !inS(x, y - 1)) ? 3 : 1]); continue; }
    img.px(x, y, idx(ST, 4 + (x > 16 ? 1 : 0) - (y > 34 ? 1 : 0) + ((x * 3 + y) % 7 === 0 ? -1 : 0))); }
  // the key: its bow a ring with a quatrefoil, the stem, the bit with two wards
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = Math.hypot(i, j); if (d > 2.4 || d < 1.2) continue; img.px(cx + 1 + i, 20 + j, GILT[i - j > 0 ? 3 : 2]); }
  for (let y = 23; y < 33; y++) { img.px(cx + 1, y, GILT[2]); } for (const [x, y] of [[cx + 2, 30], [cx + 3, 30], [cx + 2, 32], [cx + 3, 32], [cx + 3, 31]]) img.px(x, y, GILT[2]);
  for (const [x, y] of [[sx0 + 3, 16], [sx1 - 3, 16], [sx0 + 3, 33], [sx1 - 3, 33]]) img.px(x, y, GILT[1]);
  for (const [x, y] of [[sx1 - 3, 36], [sx1 - 4, 37], [sx1 - 3, 37], [sx1 - 5, 38]]) img.px(x, y, DP[1]); img.px(sx1 - 2, 38, ST[5]);
});

// ---------------------------------------------------------------- 31 a plum velvet daybed with scrolled ends
const daybed = () => mk(68, 32, (img) => {
  const yb = 31, x0 = 6, x1 = 61;
  // three short cabriole legs and the carved seat rail with a shell at its middle
  for (const [x, d] of [[x0 + 1, -1], [34, 1], [x1 - 1, 1]]) cabriole(img, x, 26, yb - 26, d, GILT, 2, { w: 3 }); for (const x of [x0, x0 + 1, 34, 35, x1 - 1, x1]) img.px(x, yb, GILT[0]);
  for (let x = x0 - 1; x <= x1 + 1; x++) for (let j = 0; j < 3; j++) img.px(x, 23 + j, GILT[cl(2 + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0) + ((x + j) % 5 === 0 && j === 1 ? -1 : 0), 0, 3)]); shell(img, 34, 27, 2);
  // the long squab, the high scrolled head end and the low foot end, all in plum velvet on gilt frames
  velvet(img, x0, 16, x1 - x0, 7, { b: 2, sp: 7, seed: 9, wear: 0.25 });
  for (let y = 3; y < 23; y++) { const t = (y - 3) / 19, out = Math.round(Math.sin(t * Math.PI * 0.9) * -2 + (t < 0.2 ? (0.2 - t) * 18 : 0)); for (let x = x0 - 4 + out; x < x0 + 3; x++) img.px(x, y, idx(CP, 2 + (y < 6 ? 1 : 0) + (x === x0 + 2 ? 1 : 0) - (x === x0 - 4 + out ? 1 : 0))); }
  giltStroke(img, [[x0 + 3, 22], [x0 + 3, 12], [x0 + 1, 5], [x0 - 3, 3]], 2); volute(img, x0 - 3, 6, 3, -Math.PI / 2, 0.85, -1, GILT, 2, 2);
  for (let y = 10; y < 23; y++) { const t = (y - 10) / 12, out = Math.round(t < 0.25 ? (0.25 - t) * 10 : 0); for (let x = x1 - 2; x < x1 + 4 - out + 0; x++) img.px(x, y, idx(CP, 2 + (y < 12 ? 1 : 0) + (x >= x1 + 3 - out ? 1 : 0))); }
  giltStroke(img, [[x1 - 3, 22], [x1 - 3, 14], [x1, 10], [x1 + 3, 11]], 2); volute(img, x1 + 3, 13, 2.2, -Math.PI / 2, 0.85, 1, GILT, 3, 1);
  // the bolster's round end at the head, pleated to a gilt button, a tassel
  for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i, j); if (d > 4.3) continue; const a = Math.atan2(j, i), pl = Math.floor((a + 4) / 0.5) & 1, s = (i * 0.6 - j * 0.8) / Math.max(1, d); img.px(x0 + 7 + i, 12 + j, d < 1.2 ? GILT[2] : idx(CP, 2 + (s > 0.3 ? 1 : s < -0.3 ? -1 : 0) - pl)); }
  for (let j = 0; j < 4; j++) img.px(x0 + 7, 17 + j, GILT[j === 3 ? 1 : 2]); img.px(x0 + 6, 20, GILT[1]); img.px(x0 + 8, 20, GILT[2]);
  // a grey throw cast over the foot end, folding over the rail and falling in three folds, fringed
  for (let x = 40; x <= x1 + 1; x++) { const t = (x - 40) / (x1 + 1 - 40), lift = Math.round(Math.sin(t * Math.PI) * 1.5), drop = 22 + Math.round((t > 0.4 ? (t - 0.4) * 9 : 0) + Math.sin(x * 0.9) * 0.8); for (let y = 15 - lift; y <= drop; y++) { const f = Math.sin((x - 40) * 0.8 + y * 0.05); img.px(x, y, idx(ST, 4 + (y < 17 - lift ? 1 : 0) + (f > 0.55 ? 1 : f < -0.55 ? -1 : 0) + (x === x1 + 1 ? 1 : 0))); } if (x % 2 === 0) { img.px(x, drop + 1, GILT[1]); } }
});

// ---------------------------------------------------------------- 32 an empty bird cage on a turned stand
const birdCage = () => mk(26, 86, (img) => {
  const yb = 85, cx = 13;
  // the stand: an ebonised domed foot ringed in gilt, a turned column, a gilt tray-plate at the top
  lathe(img, cx, 77, yb - 1, (y) => 3 + Math.sqrt(Math.max(0, 1 - Math.pow((y - yb + 1) / 8, 2))) * 7, (x, y, l) => idx(BK, 2 + band(l)));
  for (let x = cx - 10; x < cx + 10; x++) img.px(x, yb, BK[1]);
  lathe(img, cx, 49, 76, (y) => 1.6 + (y > 72 ? (y - 72) * 0.5 : 0) + (Math.abs(y - 62) < 2 ? 1.4 : 0), (x, y, l) => idx(BK, 2 + band(l)));
  for (const y of [61, 63, 76]) for (let x = cx - 3; x < cx + 3; x++) if (img.a(x, y)) img.px(x, y, GILT[x >= cx ? 3 : 1]);
  for (let x = cx - 6; x <= cx + 5; x++) { img.px(x, 48, GILT[x > cx ? 3 : 2]); img.px(x, 49, GILT[1]); }
  // the cage: a gilt base band, wires up a bell-shaped dome to a hanging ring; the far wires seen between, darker; two rings round it
  const half = (y) => { const t = (y - 9) / 36; return t < 0.42 ? 9 * Math.sin((t / 0.42) * Math.PI / 2) + 0.5 : 9.5; };
  for (let y = 9; y <= 44; y++) { const h = half(y); for (let k = -4; k <= 4; k++) { const u = k / 4.5, X = Math.round(cx + u * h - 0.5); img.px(X, y, GILT[u > 0.3 ? 2 : 1]); } for (let k = -3; k <= 4; k++) { const u = (k - 0.5) / 4.5, X = Math.round(cx + u * h * 0.9 - 0.5); if (!img.a(X, y)) img.px(X, y, GILT[0]); } }
  for (const y of [24, 34]) { const h = half(y); for (let x = Math.round(cx - h); x < Math.round(cx + h); x++) img.px(x, y, GILT[x > cx + 2 ? 3 : 2]); }
  for (let y = 41; y <= 46; y++) for (let x = cx - 10; x <= cx + 9; x++) img.px(x, y, GILT[cl(2 + (y === 41 ? 1 : 0) - (y === 46 ? 1 : 0) + (x === cx + 9 ? 1 : x === cx - 10 ? -1 : 0), 0, 3)]);
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2, X = Math.round(cx + Math.cos(a) * 2.2 - 0.5), Y = Math.round(5.5 + Math.sin(a) * 2.6); img.px(X, Y, GILT[Math.cos(a) > 0 ? 3 : 2]); } img.px(cx - 1, 8, GILT[2]); img.px(cx, 8, GILT[3]);
  // the perch, a seed cup, and the little door hinged at its top and swung up and open
  for (let x = cx - 7; x <= cx + 7; x++) img.px(x, 31, WD[x > cx ? 4 : 3]); for (let x = cx + 3; x < cx + 7; x++) { img.px(x, 39, LM[2]); img.px(x, 40, LM[1]); }
  for (let y = 33; y <= 40; y++) for (let x = cx - 4; x <= cx - 1; x++) img.px(x, y, 0);
  for (let i = 0; i < 5; i++) { img.px(cx - 4 - i, 33 - i, GILT[2]); img.px(cx - 1 - i, 33 - i, GILT[2]); img.px(cx - 2 - i, 33 - i, GILT[1]); }
});

// ---------------------------------------------------------------- 33 a painted folding screen, one leaf torn
const foldingScreen = () => mk(60, 62, (img) => {
  const yb = 61, leaves = [[2, 19, 1], [21, 38, -1], [40, 57, 1]];
  leaves.forEach(([x0, x1, face], k) => { const top = 4 + (k === 1 ? 0 : 3), mid = (x0 + x1) / 2;
    // the shaped head of each leaf, its gilt frame and grey painted canvas (the middle leaf turned from the moon, a step darker)
    const inL = (x, y) => { if (x < x0 || x > x1 || y > yb - 3) return false; const dx = x + 0.5 - mid, hd = (x1 - x0 + 1) / 2; return y >= top + 5 || (y >= top && (dx * dx) / (hd * hd) + Math.pow((top + 5 - y - 0.5) / 5.5, 2) <= 1); };
    for (let y = top; y <= yb - 3; y++) for (let x = x0; x <= x1; x++) { if (!inL(x, y)) continue; const edge = !inL(x - 1, y) || !inL(x + 1, y) || !inL(x, y - 1) || !inL(x, y + 1), edge2 = !inL(x - 2, y) || !inL(x + 2, y) || !inL(x, y - 2) || !inL(x, y + 2);
      if (edge) img.px(x, y, GILT[cl((face > 0 ? 2 : 1) + ((!inL(x + 1, y) || !inL(x, y - 1)) ? 1 : -1), 0, 3)]); else if (edge2) img.px(x, y, ST[face > 0 ? 2 : 1]);
      else { const v = (y - top) / (yb - top); img.px(x, y, idx(ST, (face > 0 ? 4 : 3) + (v < 0.55 ? 0 : -1) + (x > x1 - 4 && face > 0 ? 1 : 0))); } }
    // painted on each: a ground line and a clipped tree in a tub, a different form on each leaf
    const gy = yb - 12; for (let x = x0 + 3; x <= x1 - 3; x++) img.px(x, gy, idx(GR, face > 0 ? 2 : 1));
    const tx = Math.round(mid), G = (x, y, t) => { if (inL(x, y)) img.px(x, y, idx(GR, t - (face > 0 ? 0 : 1))); };
    for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) img.px(tx + i, gy - 1 - j, idx(ST, (face > 0 ? 2 : 1) + (i === 2 ? 1 : 0)));
    if (k === 0) for (let j = 0; j < 22; j++) { const hw = Math.round(j * 0.26); for (let i = -hw; i <= hw; i++) G(tx + i, gy - 26 + j, 3 + (i > 0 ? 1 : 0) - (j > 18 ? 1 : 0)); }
    if (k === 1) { for (let j = 0; j < 10; j++) G(tx, gy - 5 - j, 1); for (const [cy, r] of [[gy - 18, 4.5], [gy - 27, 3.2]]) for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j <= r * r) G(tx + i, Math.round(cy) + j, 3 + (i - j > 1 ? 1 : 0)); }
    if (k === 2) for (let j = 0; j < 24; j++) { const hw = 1 + Math.round(j * 0.25), ph = ((j + 0.0) % 6) < 4; for (let i = -hw; i <= hw; i++) if (ph || Math.abs(i) < 1) G(tx + i, gy - 28 + j, 3 + (i > 0 ? 1 : 0) - (((j % 6) === 3) ? 1 : 0)); }
    // the feet
    for (const fx of [x0 + 1, x1 - 3]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(fx + i, yb - 2 + j, idx(WD, 2 + (i === 2 ? 1 : 0) - (j === 2 ? 1 : 0))); });
  // the hinges, gilt, two to a join
  for (const x of [20, 39]) for (const y of [16, 48]) { img.px(x, y, GILT[2]); img.px(x, y + 1, GILT[1]); }
  // the torn leaf: a rip down the third leaf, its canvas flap hanging, the dark behind showing through
  for (let j = 0; j < 14; j++) { const x = 46 + Math.round(j * 0.35); img.px(x, 22 + j, DP[0]); img.px(x + 1, 22 + j, DP[1]); }
  for (let j = 0; j < 9; j++) { img.px(49 + Math.round(j * 0.4), 24 + j, ST[5]); img.px(50 + Math.round(j * 0.4), 24 + j, ST[3]); }
});

export const ITEMS = [
  item('sf_fauteuil', 'Gilt armchair', fauteuil),
  item('sf_tabouret', 'Velvet footstool', tabouret),
  item('sf_porter_chair', "Porter's hooded chair", porterChair),
  item('sf_longcase', 'Longcase clock', longcase),
  item('sf_commode', 'Ormolu commode', commode),
  item('sf_console_oranges', 'Gilt console with oranges', consoleOranges),
  item('sf_pole_screen', 'Pole screen', poleScreen),
  item('sf_daybed', 'Velvet daybed', daybed),
  item('sf_bird_cage', 'Bird cage on a stand', birdCage),
  item('sf_folding_screen', 'Painted folding screen', foldingScreen),
];
