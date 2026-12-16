// Mages' Rise scenery: WALL pieces, part two (the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
import { mk, item, lift, over, step, shade, block, bar, bolt, wardNail, stone, pit, glyph, glyphPx, microRun, ring, staple, path, cord,
  crystal, cluster, drapeZ, drapeTone, fanTone, ribbon, stampT, links, linkAt, lathe, haze, bay, H, idx, cl, lerp, OL, PL, ST, DP, I, GD, BZ, GV, GL, IC, WD, BK, MO, MS, CL, SK, MB, RB, GB, BN, SH, RU, OC, BR, LX, LY } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_sigil_shield
// a guardsman's heater shield of the Rise, hung by its leather guige from a brass-capped ward-nail: limewood faced in royal-blue paint, a
// riveted iron rim, the Rise's arms painted pale on it (a capped tower within a ward-ring); a sword-cut through the rim to
// the raw wood at the upper left, the paint chipped and rubbed along the lower edge
const sigilShield = () => mk(28, 38, (img) => {
  const cx = 13.5, top = 10, Hs = 26, hwAt = (y) => { const v = (y - top) / Hs; return v < 0.45 ? 11 : 11 * Math.sqrt(Math.max(0, 1 - ((v - 0.45) / 0.55) ** 1.6)); };
  // the guige: the strap from the nail to the shield's two upper corners
  cord(img, [[13.5, 2], [8, 6], [4, 10]], { w: 2, R: WD, b: 1 }); cord(img, [[14, 2], [19.5, 6], [23.5, 10]], { w: 2, R: WD, b: 2 });
  for (let y = top; y < top + Hs; y++) { const hw = hwAt(y); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), rim = x === Math.round(cx - hw) || x === Math.round(cx + hw) - 1 || y === top || hwAt(y + 1) < hw - 0.9 && (x <= Math.round(cx - hwAt(y + 1)) || x >= Math.round(cx + hwAt(y + 1)) - 1);
      if (rim) { img.px(x, y, I[y === top ? 4 : u > 0.6 ? 4 : 2]); continue; } img.px(x, y, GL[cl(1 + (u > 0.62 ? 1 : 0) + (u > 0.86 ? 1 : 0) - (u < 0.16 ? 1 : 0), 0, 3)]); } }
  for (let x = Math.round(cx - 11) + 1; x < Math.round(cx + 11) - 1; x++) img.px(x, top + 1, GL[2]);
  // the sigil: the Rise's arms, a pale ring and a capped tower within it, painted (it takes the shield's curve)
  const dc = (x, y, b) => { const u = (x + 0.5 - (cx - 11)) / 22; img.px(x, y, ST[cl(b + (u > 0.62 ? 1 : 0) - (u < 0.16 ? 1 : 0), 2, 6)]); };
  const sy = top + 12; for (let y = sy - 9; y <= sy + 9; y++) for (let x = Math.round(cx - 9); x <= Math.round(cx + 9); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sy); if (d >= 7 && d <= 8.5) dc(x, y, 4); }
  // the tower: a cone cap over a jutting eave, a slit window, the door dark at its foot
  ['...45...', '..3455..', '.334556.', '33444556', '.344455.', '.344.55.', '.344455.', '.344455.', '.34..55.', '.34..55.'].forEach((r, j) => { for (let i = 0; i < 8; i++) { if (r[i] === '.') continue; dc(Math.round(cx) - 4 + i, sy - 5 + j, +r[i]); } });
  // the rivets of the rim; the sword-cut to the wood; the paint rubbed off along the foot
  for (const [x, y] of [[4, 12], [12, 11], [21, 12], [4, 21], [22, 21], [8, 30], [18, 30]]) { img.px(x, y, I[4]); }
  for (const [x, y, c] of [[5, 11, WD[4]], [6, 12, WD[3]], [6, 13, WD[4]], [7, 14, WD[3]], [7, 15, WD[2]], [5, 12, OL], [6, 11, WD[3]]]) img.px(x, y, c);
  for (const [x, y] of [[9, 31], [10, 31], [15, 32], [16, 32], [17, 31], [11, 33]]) img.px(x, y, WD[2]);
  // the nail: a brass-capped ward-nail
  img.px(13, 1, BR[3]); img.px(14, 1, BR[5]); img.px(13, 2, BR[1]); img.px(14, 2, BR[2]);
});

// ------------------------------------------------------------ sw_rune_calendar
// a slate almanac disc (a peg-calendar) held to the wall by four iron cramps: its outer band drilled with twenty-eight night-holes, a brass
// nail at every seventh; a brass peg stands in tonight's hole, tied by a little chain to a staple so it is never lost; a sunk middle band
// carries the eight ward-glyphs, tonight's faintly alight; a raised hub carved with the crescent
const runeCalendar = () => mk(40, 42, (img) => {
  const cx = 20, cy = 20, R0 = 17;
  for (const [x, y] of [[cx - 1, 1], [cx - 1, 36], [1, cy - 1], [36, cy - 1]]) block(img, x, y, 3, 3, I, 2, { hi: 1 });
  for (let y = 0; y < 40; y++) for (let x = 0; x < 40; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > R0) continue; const l = (dx * LX + dy * LY) / Math.max(1, d);
    let t; if (d > R0 - 1.2) t = l > 0.2 ? 5 : l < -0.3 ? 1 : 3;
    else if (d > 11.5) { t = 3; if (d < 12.4) t = l > 0 ? 2 : 4; }
    else if (d > 5.5) { t = 2; if (d > 10.6) t = l > 0 ? 1 : 3; if (d < 6.4) t = l > 0 ? 3 : 1; }
    else t = 3 + (l > 0.3 ? 1 : l < -0.3 ? -1 : 0);
    img.px(x, y, idx(I, t)); }
  // the twenty-eight night-holes: each a drilled pit, its upper wall dark and its lower lip lit
  const hole = (k) => { const a = -Math.PI / 2 + (k + 0.5) * Math.PI * 2 / 28; return [Math.round(cx + Math.cos(a) * 14.3 - 0.5), Math.round(cy + Math.sin(a) * 14.3 - 0.5)]; };
  for (let k = 0; k < 28; k++) { const [x, y] = hole(k); if (k % 7 === 6) { wardNail(img, x, y); continue; } img.px(x, y, I[0]); img.px(x + 1, y, I[1]); img.px(x, y + 1, I[1]); img.px(x + 1, y + 1, I[4]); }
  for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + k * Math.PI / 4, x = Math.round(cx + Math.cos(a) * 8.4 - 1.5), y = Math.round(cy + Math.sin(a) * 8.4 - 2); glyph(img, k, x, y, 3, 4, { dark: I[0], glow: k === 3, hot: 0 }); }
  // the crescent cut in the hub
  for (let y = cy - 3; y <= cy + 3; y++) for (let x = cx - 3; x <= cx + 3; x++) { const a = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), b = Math.hypot(x + 0.5 - cx - 1.6, y + 0.5 - cy + 0.8); if (a < 3.1 && b > 2.6) img.px(x, y, I[1]); }
  // tonight's peg: a brass peg standing in its hole, its ring, and the little chain looping down to a staple under the disc
  const [px, py] = hole(10); for (const [x, y, c] of [[px, py, BR[2]], [px + 1, py, BR[4]], [px, py - 1, BR[3]], [px + 1, py - 1, BR[5]]]) img.px(x, y, c);
  ring(img, px + 1.5, py + 3, 0.8, 1.9, BR, 3);
  links(img, [[px + 1.5, py + 5], [px - 1, py + 10], [px - 4, py + 14], [cx + 0.5, 38.5]], { R: I, b: 3, sp: 3.2 });
  for (const [x, y] of [[7, 30], [8, 31], [6, 29]]) img.px(x, y, 0);
});

// ------------------------------------------------------------ sw_crystal_niche
// a pointed niche cut in the wall: a frame of dressed ward-stone with a glyph keystone, a projecting sill on a small corbel; in the dark of it a
// knuckle of the Rise's own rock with violet and blue crystal grown out of it, the back of the niche lifted a step where the crystal glows
const crystalNiche = () => mk(30, 50, (img) => {
  const cx = 15, ax = 15, sy = 18, X0 = 6, X1 = 23, Yb = 40;
  const inArch = (x, y, m) => { if (y >= sy) return x >= X0 - m && x <= X1 + m; const r = 15 + m, dl = Math.hypot(x + 0.5 - (X1 + 1 - 15 + m * 0), y + 0.5 - sy), dr = Math.hypot(x + 0.5 - (X0 + 15 - m * 0), y + 0.5 - sy); return dl <= r && dr <= r && y >= 1; };
  // the frame: everything within the outer arch and jambs, less the opening
  for (let y = 0; y <= Yb + 1; y++) for (let x = 0; x < 30; x++) { if (!inArch(x, y, 4) || inArch(x, y, 0)) continue; const lit = !inArch(x + 1, y - 1, 4), sh = !inArch(x - 1, y + 1, 4);
    let t = 3; if (lit) t = 5; else if (sh) t = 2; if (inArch(x - 1, y, 0) || inArch(x, y + 1, 0)) t = 2; if (inArch(x + 1, y, 0) || inArch(x, y - 1, 0)) t = 4; if (y >= sy && (y - sy) % 8 === 0) t = Math.min(t, 2); img.px(x, y, PL[t]); }
  // the keystone with its glyph
  for (let y = 0; y < 7; y++) for (let x = 12; x <= 17; x++) if (img.a(x, y) || y > 0) { if (!inArch(x, y, 4) || inArch(x, y, 0)) continue; img.px(x, y, PL[y === 0 || x === 17 ? 5 : x === 12 ? 2 : 4]); }
  glyph(img, 3, 13, 1, 4, 5, { glow: true, hot: 0.1, seed: 4 });
  // the dark of the niche, lifted round the crystal
  for (let y = 0; y <= Yb; y++) for (let x = X0; x <= X1; x++) { if (!inArch(x, y, 0)) continue; const d = Math.hypot((x - 14.5) * 0.9, y - 33); img.px(x, y, d < 6.5 ? DP[3] : d < 10 ? DP[2] : DP[1]); }
  for (let y = 0; y <= Yb; y++) { if (inArch(X1, y, 0)) img.px(X1, y, DP[0]); }
  for (let x = X0; x <= X1; x++) for (let y = 0; y < Yb; y++) if (inArch(x, y, 0) && !inArch(x, y - 1, 0)) { img.px(x, y, DP[0]); img.px(x, y + 1, DP[0]); break; }
  // the rock knuckle on the sill, the crystal grown out of it
  for (let y = 35; y <= Yb; y++) { const hw = 6 - (Yb - y) * 0.7; for (let x = Math.round(14.5 - hw); x <= Math.round(14.5 + hw); x++) img.px(x, y, ST[y === 35 ? 3 : x > 16 ? 3 : 2]); }
  cluster(img, 14, 38, [[-38, 9, 1.6, GV, 1, 0.5], [12, 15, 2.2, GV, 2, 0.4], [-8, 12, 1.8, GL, 1], [40, 9, 1.6, GV, 1], [62, 6, 1.3, IC, 1, undefined, 2, 0], [-64, 5, 1.2, GL, 1, undefined, -3, 1]]);
  // the sill and its corbel
  for (let x = X0 - 3; x <= X1 + 3; x++) { img.px(x, Yb + 1, PL[x > X1 ? 6 : 5]); img.px(x, Yb + 2, PL[4]); img.px(x, Yb + 3, PL[2]); }
  for (let j = 0; j < 4; j++) { const hw = 5 - j * 1.2; for (let x = Math.round(14.5 - hw); x <= Math.round(14.5 + hw); x++) img.px(x, Yb + 4 + j, PL[x > 15 ? 4 : 3 - (j === 3 ? 1 : 0)]); }
});

// ------------------------------------------------------------ sw_mantle_peg
// a mage's mantle hung by the loop at its collar from a turned oak peg in a bolted block: charcoal wool gathered at the neck under a brass
// ward-clasp, falling straight in a few broad folds that fan from the collar, the hem rising and dipping with them; the royal-blue lining turned
// back down its open east edge; a pale running ward-knot embroidered above the hem; the wool rubbed thin along one crest
const mantlePeg = () => mk(30, 64, (img) => {
  const cx = 14.5, yc = 9, yb = 59, hw = (y) => { const v = (y - yc) / (yb - yc); return 2.5 + 9.8 * Math.pow(v, 0.72); };
  const z = (u, v) => Math.cos((u * 3 + 0.35 + 0.18 * Math.sin(u * 5.3 + 1.1)) * Math.PI);
  // a length of oak peg-rail and the peg: a short turned peg with a knob, the loop of cord over it
  for (let x = 4; x <= 25; x++) { img.px(x, 1, WD[x > 21 ? 4 : 3]); img.px(x, 2, WD[2]); img.px(x, 3, WD[2]); img.px(x, 4, WD[1]); } img.px(4, 2, WD[1]); img.px(25, 2, WD[3]);
  for (const [x, y, c] of [[14, 5, WD[2]], [15, 5, WD[3]], [13, 6, WD[2]], [14, 6, WD[3]], [15, 6, WD[4]], [16, 6, WD[3]]]) img.px(x, y, c);
  for (let x = 12; x <= 17; x++) img.px(x, 7, RB[x > 15 ? 3 : 2]); img.px(12, 8, RB[1]); img.px(17, 8, RB[2]); img.px(13, 5, RB[2]); img.px(16, 5, RB[3]);
  for (let y = yc; y <= yb + 2; y++) { const w = hw(Math.min(y, yb)), v = (Math.min(y, yb) - yc) / (yb - yc), x0 = Math.round(cx - w), x1 = Math.round(cx + w) - 1;
    for (let x = x0; x <= x1; x++) { const u = (x + 0.5 - cx) / w, hemY = yb + Math.round(z(u, 1) * 1.5); if (y > hemY) continue;
      const lining = y > yc + 5 && x >= x1 - (v > 0.5 ? 2 : 1), t = fanTone(u, v, 3, 0.35);
      let c = lining ? GL[cl(1 + (x === x1 ? 1 : 0) + Math.max(0, t), 0, 3)] : DP[cl(3 + t + (x === x0 ? -1 : 0) + (y >= hemY - 1 ? -1 : 0), 1, 5)];
      img.px(x, y, c); } }
  // the embroidered band above the hem: a row of pale ward-knots, each a 2 px cluster lit on its upper east, three apart
  { const y0 = yb - 6, w0 = hw(yb - 6), xa = Math.round(cx - w0) + 2, xb = Math.round(cx + w0) - 5, on = (X, Y) => img.a(X, Y) && !GL.includes(img.get(X, Y));
    for (let x = xa; x + 1 <= xb; x += 5) { if (![[0, 0], [1, 0], [0, 1], [1, 1]].every(([i, j]) => on(x + i, y0 + j))) continue; img.px(x, y0, ST[4]); img.px(x + 1, y0, ST[5]); img.px(x, y0 + 1, ST[2]); img.px(x + 1, y0 + 1, ST[3]); } }
  for (const [x, y] of [[9, 34], [9, 35], [9, 36], [10, 37]]) if (img.get(x, y) === DP[4]) img.px(x, y, DP[5]);
  // the clasp: two brass bosses and the bar between, at the gathered neck
  wardNail(img, 12, 10); wardNail(img, 16, 10); img.px(14, 11, BR[4]); img.px(15, 11, BR[2]);
});

// ------------------------------------------------------------ sw_crystal_breach
// the Rise's crystal breaking out through the foot of a wall: a ragged black hole where blocks have burst, three fragments of dressed ward-stone
// shoved out askew round it, and a cluster of violet and blue prisms thrust out of the dark, points up and out, cloudy at the root
const crystalBreach = () => mk(46, 42, (img) => {
  // the hole
  for (let y = 18; y < 40; y++) for (let x = 6; x < 38; x++) { const dx = (x + 0.5 - 21) / 14, dy = (y + 0.5 - 31) / 9.5, w = 1 + 0.18 * Math.sin(x * 1.7) * Math.cos(y * 1.3); if (dx * dx + dy * dy > w) continue; img.px(x, y, DP[(dx * dx + dy * dy) > 0.72 * w ? 1 : 0]); }
  // the shoved blocks: canted, chipped, lit on top and east
  const blk = (pts, b) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++) { let inside = true, edge = -1;
      for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], c = (bx - ax) * (y + 0.5 - ay) - (by - ay) * (x + 0.5 - ax); if (c < 0) { inside = false; break; } if (c / Math.hypot(bx - ax, by - ay) < 1.1) edge = i; }
      if (!inside) continue; let t = b; if (edge >= 0) { const [ax, ay] = pts[edge], [bx, by] = pts[(edge + 1) % pts.length], nx = by - ay, ny = -(bx - ax), l = (nx * LX + ny * LY) / Math.hypot(nx, ny); t += l > 0.4 ? 2 : l > 0 ? 1 : -1; } img.px(x, y, PL[cl(t, 0, 7)]); } };
  blk([[2, 22], [12, 19], [13, 26], [3, 29]], 3); blk([[27, 15], [40, 17], [39, 24], [26, 22]], 3); blk([[34, 32], [44, 33], [43, 40], [33, 39]], 2);
  for (const [x, y] of [[4, 25], [5, 26], [36, 20], [35, 36], [36, 37]]) step(img, x, y, -1);
  // the crystal: prisms from the dark, the largest up and east toward the light
  cluster(img, 20, 33, [[-52, 16, 2.2, GV, 1, 0.45], [-18, 24, 2.8, GV, 2, 0.35], [8, 30, 3.2, GL, 1, 0.5], [30, 21, 2.4, GV, 1, 0.55], [58, 15, 2, IC, 1, undefined, 2, 1], [-80, 9, 1.6, GL, 1, undefined, -2, 2], [82, 10, 1.5, GV, 1, undefined, 4, 3]]);
  // grit fallen on the lowest block's top
  for (const [x, y, c] of [[37, 32, ST[3]], [38, 32, ST[4]], [41, 33, ST[3]]]) img.px(x, y, c);
});

// ------------------------------------------------------------ sw_dukes_writ
// the Duke's writ nailed up on the wall of the Rise: a broad sheet of parchment on four iron nails, his chain-mark struck in ochre at its head,
// a great initial and lines of close black-letter (illegible at this distance), the foot corner torn and curling; his ochre seal on a
// ribbon through a slit at the foot; rust run from the nails
const dukesWrit = () => mk(28, 44, (img) => {
  const x0 = 2, y0 = 2, w = 23, h = 30;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (x > x0 + w - 6 + (y - (y0 + h - 6)) && y > y0 + h - 6) continue; let t = 1; if (y === y0 || x === x0 + w - 1) t = 2; if (x === x0 || y === y0 + h - 1) t = 0; if (H(x >> 2, y >> 2, 8) > 0.8 && t === 1 && (x + y) % 5 < 3) t = 1; img.px(x, y, GB[t]); }
  // the curl of the torn corner, its back a step darker
  for (const [x, y, c] of [[x0 + w - 5, y0 + h - 2, GB[0]], [x0 + w - 4, y0 + h - 3, GB[0]], [x0 + w - 3, y0 + h - 4, GB[0]], [x0 + w - 4, y0 + h - 4, GB[1]], [x0 + w - 5, y0 + h - 3, GB[1]], [x0 + w - 5, y0 + h - 4, GB[0]], [x0 + w - 2, y0 + h - 5, GB[0]]]) img.px(x, y, c);
  // the chain-mark at the head: two linked rings in ochre; the great initial
  for (const [cx, cy] of [[11.5, 6.5], [15.5, 6.5]]) for (let y = 3; y < 11; y++) for (let x = 8; x < 20; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > 1.4 && d < 2.9) img.px(x, y, OC[d < 2.1 ? 3 : 2]); }
  for (let y = 12; y < 17; y++) for (let x = 4; x < 8; x++) img.px(x, y, OC[(x + y) % 3 === 0 ? 2 : 3]); img.px(5, 13, GB[1]); img.px(6, 15, GB[1]);
  // lines of black-letter: words of 2..5 strokes, ascenders here and there, ragged ends
  for (let r = 0; r < 6; r++) { const y = 13 + r * 3; let x = r < 2 ? 9 : 4; const end = x0 + w - 2 - (r === 5 ? 9 : H(r, 2, 3) * 3);
    while (x < end) { const wl = 2 + Math.floor(H(x, r, 5) * 4); for (let i = 0; i < wl && x + i < end; i++) { img.px(x + i, y, GB[0]); if (H(x + i, r, 9) > 0.78) img.px(x + i, y - 1, GB[0]); } x += wl + 1; } }
  // the nails and their rust runs
  for (const [x, y] of [[3, 3], [23, 3], [3, 29], [18, 29]]) { img.px(x, y, I[3]); img.px(x + 1, y, I[1]); for (let j = 1; j < 4; j++) img.px(x + (j > 2 ? 1 : 0), y + j, RU[j < 3 ? 1 : 0]); }
  // the seal on its ribbon through slits at the foot
  for (const [px, pts] of [[0, [[12, 31], [11, 35], [10.5, 38]]], [1, [[14, 31], [15, 35], [15.5, 37]]]]) cord(img, pts, { w: 2, R: OC, b: 2 + px });
  for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++) { const u = (x + 0.5 - 3.5) / 3.5, v = (y + 0.5 - 3) / 3; if (u * u + v * v > 1.08) continue; const l = u * 0.6 - v * 0.8; img.px(10 + x, 37 + y, OC[l > 0.5 ? 4 : l > 0 ? 3 : l > -0.4 ? 2 : 1]); }
  img.px(12, 39, OC[1]); img.px(13, 39, OC[1]); img.px(14, 40, OC[4]); img.px(12, 40, OC[2]);
});

export const ITEMS = [
  lift(item('sw_sigil_shield', 'A guardsman\'s heater shield of the Rise on its leather guige from a ward-nail: royal-blue paint on limewood in a riveted iron rim, the Rise\'s pale arms (a capped tower in a ward-ring), a sword-cut to the raw wood, paint rubbed off its foot', 'wall', sigilShield), 50),
  lift(item('sw_rune_calendar', 'A slate peg-almanac disc held by four iron cramps: twenty-eight drilled night-holes with a brass nail every seventh, a sunk band with the eight ward-glyphs (tonight\'s faintly alight), a hub carved with the crescent; a brass peg in tonight\'s hole, chained so it is never lost', 'wall', runeCalendar), 50),
  lift(item('sw_crystal_niche', 'A pointed niche in dressed ward-stone with a glyph keystone, a sill on a little corbel; in its dark a knuckle of the Rise\'s rock with violet and blue crystal grown out of it, the niche\'s back lifted a step by the glow', 'wall', crystalNiche), 40),
  lift(item('sw_mantle_peg', 'A mage\'s charcoal wool mantle hung by its collar loop from a turned oak peg in a bolted block: a brass ward-clasp, folds fanning from the neck, the royal-blue lining turned back down its edge, a hem embroidered with a row of pale ward-knots', 'wall', mantlePeg), 8),
  lift(item('sw_crystal_breach', 'The Rise\'s crystal breaking out through the foot of a wall: a ragged black hole, three dressed blocks shoved out askew round it, violet and blue prisms thrust out points up and out', 'wall', crystalBreach), 14),
  lift(item('sw_dukes_writ', 'The Duke\'s writ nailed to the wall: parchment on four iron nails, his ochre chain-mark at its head, a great initial and close black-letter lines, a torn curling corner, his ochre seal on a ribbon, rust run from the nails', 'wall', dukesWrit), 52),
];
