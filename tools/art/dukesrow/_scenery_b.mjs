// Dukes' Row, floor scenery part B (roster in _scenery_a.mjs): the garden's stone and wrought iron.
//  sf_toppled_urn  sf_tufa_fountain  sf_stone_pineapple  sf_mounting_block  sf_boot_scraper  sf_wheel_guard  sf_rail_lamp  sf_iron_settee
import { mk, item, lathe, solid, foliage, leafTone, rimLit, sprig, block, moulding, moss, streak, crack, pebbles, bed, giltLine, bead, giltV, giltBall,
  limb, arcBar, spline, stroke, scrollPts, wire, bar, lit, band, up, dn, idx, cylTone, H, cl, lerp, tp,
  LS, CR, LM, GD, IR, CP, ST, LF, GR, BK, WD, FS, DT, FC, BN, DP, VG, RU, WT, MS, CD, BOX, GILT, BOLE, LEAD } from './_scenery_kit.mjs';

// a turned body lying on its side: axis the row cy, from x0 to x1, radius rOf(x); lit by n ~ (-dr/dx, v, sqrt(1 - v^2))
function latheH(img, cy, x0, x1, rOf, col) { const r = (x) => (x < x0 || x > x1 ? 0 : Math.max(0, rOf(x + 0.5)));
  for (let x = x0; x <= x1; x++) { const R = r(x); if (R < 0.5) continue; const dr = (r(x + 1) - r(x - 1)) / 2;
    for (let y = Math.round(cy - R); y < Math.round(cy + R); y++) { const v = cl((y + 0.5 - cy) / R, -0.999, 0.999), l = lit(-dr, v, Math.sqrt(1 - v * v)), c = col(x, y, l, v, (x - x0) / Math.max(1, x1 - x0)); if (c) img.px(x, y, c); } } }
// a volute: a wire spiral from radius r at angle a0 winding `turns` inward about (cx, cy); dir 1 clockwise on screen
const volute = (img, cx, cy, r, a0, turns, dir, R, b, w = 1) => wire(img, scrollPts(cx, cy, r, r * 0.28, a0, turns, dir, 40), R, b, w);

// ---------------------------------------------------------------- 10 a garden urn toppled off its socle
const toppledUrn = () => mk(56, 30, (img) => {
  const yb = 29;
  // the socle it stood on, an iron dowel left standing in its bed, moss over the top
  block(img, 2, 17, 14, 13, LS, 4, { seed: 3, damp: 3 }); moulding(img, 1, 15, 16, [2, 1], LS, 4);
  for (let j = 0; j < 4; j++) { img.px(8, 11 + j, IR[2]); img.px(9, 11 + j, IR[4]); } streak(img, 9, 17, 4, 1, 2, 3); for (let i = 6; i < 12; i++) img.px(i, 15, LS[3]);
  moss(img, 1, 15, 16, 3, 0.45, 2);
  // the urn on its side, its rim on the ground and its foot in the air: foot, stem, a gadrooned belly flaring to a rolled lip
  const cy = yb - 10.6 + 0.5, prof = [[18, 4.6], [21, 4.8], [22, 2.8], [24, 3], [25, 4.2], [30, 6], [35, 7.8], [39, 9.2], [41, 9.6], [42, 10.4], [45, 10.4]];
  const rOf = (x) => { for (let k = 0; k + 1 < prof.length; k++) { const [xa, ra] = prof[k], [xb, rb] = prof[k + 1]; if (x >= xa && x <= xb) return lerp(ra, rb, (x - xa) / (xb - xa)); } return 0; };
  latheH(img, cy, 18, 45, rOf, (x, y, l, v) => idx(LS, 4 + band(l) + (x >= 25 && x <= 33 && (Math.floor((v + 1) * 4.5) & 1) ? -1 : 0) + (x === 41 ? -1 : 0)));
  // the lip's broken edge: a chunk gone from its top, the break pale; the shard lies in front of the socle
  for (let x = 40; x < 45; x++) for (let y = Math.round(cy - 10.4); y < Math.round(cy - 10.4) + (x > 41 && x < 44 ? 3 : 1); y++) img.px(x, y, 0);
  for (let x = 41; x < 44; x++) img.px(x, Math.round(cy - 10.4) + 3, LS[6]);
  for (const [x, y, t] of [[19, 28, 5], [20, 28, 5], [21, 28, 4], [18, 29, 3], [19, 29, 3], [20, 29, 3], [21, 29, 3], [22, 29, 2]]) img.px(x, y, LS[t]);
  crack(img, 33, Math.round(cy - 7), 13, 4); crack(img, 37, Math.round(cy - 9), 7, 7);
  moss(img, 24, Math.round(cy - 10), 20, 4, 0.4, 5);
  // the earth run out of its mouth, and the box it held lying dead in it: a ball of brown twigs, a few dry leaves, its root clod
  bed(img, 44, yb, 12, 5, 6);
  for (let y = yb - 13; y <= yb - 3; y++) for (let x = 44; x <= 54; x++) { const dx = x + 0.5 - 49.5, dy = y + 0.5 - (yb - 8); if (dx * dx + dy * dy > 26) continue; const p = H(x, y, 3), tw = (x + y * 2) % 4 === 0 || (x * 2 - y) % 5 === 0;
    if (tw) img.px(x, y, dx - dy > 2 ? WD[3] : BK[3]); else if (p > 0.72) img.px(x, y, p > 0.88 ? FS[4] : WD[2]); }
  for (const [x, y] of [[47, yb - 12], [52, yb - 10], [45, yb - 7]]) { img.px(x, y, FS[4]); img.px(x + 1, y, FS[3]); }
  for (let x = 46; x < 52; x++) img.px(x, yb - 3, DT[(x & 1) ? 2 : 1]);
});

// ---------------------------------------------------------------- 11 a grotto fountain of tufa and shells
// tufa rockwork: Voronoi lumps lit by their own tilt and by the pillar's roundness, pitted with dark holes; o.prof(y) its half-width
const TUFA = [LS[1], LS[2], LM[0], LM[1], LM[2], LM[3]];
function tufa(img, cx, y0, y1, hw, seed = 1) { const cs = 6, cellAt = (x, y) => { const gx = Math.floor(x / cs), gy = Math.floor(y / cs); let d1 = 9, d2 = 9, bx = 0, by = 0, bh = 0;
    for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const qx = gx + a, qy = gy + c, ox = (qx + H(qx, qy, seed)) * cs, oy = (qy + H(qx, qy, seed + 1)) * cs, d = Math.hypot(x - ox, y - oy) / cs; if (d < d1) { d2 = d1; d1 = d; bx = ox; by = oy; bh = H(qx, qy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bx, by, bh }; };
  for (let y = y0; y <= y1; y++) { const h = hw(y); for (let x = Math.round(cx - h); x < Math.round(cx + h); x++) { const u = (x + 0.5 - cx) / h, c = cellAt(x + 100.5, y + 100.5), lx = (x + 100.5 - c.bx) / cs, ly = (y + 100.5 - c.by) / cs;
    let L = lit(u * 0.8, -0.15, Math.sqrt(Math.max(0, 1 - u * u * 0.64))) + (lx * 0.48 - ly * 0.62) * 0.7; let t = 3 + band(L - 0.12); if (c.d2 - c.d1 < 0.12) t -= 2; else if (c.d2 - c.d1 < 0.2) t -= 1; if (c.bh > 0.84 && c.d1 < 0.26) t = 0; else if (c.bh > 0.78 && c.d1 < 0.4 && ly > 0) t = Math.max(t, 4);
    img.px(x, y, idx(TUFA, Math.min(5, t))); } } }
// a scallop shell set in the rock: a fan of ribs (lit east), its hinge at the foot; w wide
function scallop(img, cx, yb, w, R = CR, b = 2) { const h = Math.round(w * 0.8), r = w / 2;
  for (let y = yb - h; y <= yb; y++) for (let x = Math.round(cx - r); x < Math.round(cx + r); x++) { const dx = x + 0.5 - cx, dy = yb + 0.5 - y, d = Math.hypot(dx, dy * (r / h)); if (d > r || dy < 0) continue; const a = Math.atan2(dx, dy), rib = Math.floor((a + 1.6) / 0.42), f = ((a + 1.6) / 0.42) % 1;
    img.px(x, y, idx(R, b + (f > 0.7 ? 1 : f < 0.2 ? -1 : 0) + (d > r - 1.2 ? (dx > 0 ? 1 : 0) : 0) + (rib % 2 ? 0 : 0))); }
  img.px(Math.round(cx) - 2, yb, idx(R, b - 1)); img.px(Math.round(cx) + 1, yb, idx(R, b)); }
// a fern in a crevice: three to five fronds arching out of (x, y), leaflets alternating along each
function fern(img, x, y, n = 4, s = 1, seed = 1) { for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k - (n - 1) / 2) * 0.55 * s + (H(k, seed, 1) - 0.5) * 0.3, L = 5 + Math.floor(H(k, seed, 2) * 4);
  for (let i = 0; i < L; i++) { const t = i / L, X = Math.round(x + Math.cos(a) * i + Math.sign(Math.cos(a)) * t * t * 3), Y = Math.round(y + Math.sin(a) * i + t * t * 4); img.px(X, Y, GR[2 + (Math.cos(a) > 0 ? 1 : 0)]); if (i > 0 && i < L - 1 && i % 2 === 0) { img.px(X + 1, Y, GR[3 + (Math.cos(a) > 0 ? 1 : 0)]); img.px(X - 1, Y, LF[3]); } } } }
const tufaFountain = () => mk(42, 54, (img) => {
  const cx = 21, yb = 53, wl = 40;
  // the rockwork pillar, lumpy and narrowing to a ragged top
  tufa(img, cx, 5, wl + 1, (y) => { const t = (y - 5) / (wl - 4); return 5.5 + t * 8 + Math.sin(y * 0.7) * 1.2 + (H(y >> 2, 3, 9) - 0.5) * 2.2 + (y < 9 ? -(9 - y) * 0.7 : 0); }, 7);
  // water runs down the face under the spout: the rock dark and slimed with moss there
  for (let y = 27; y <= wl; y++) for (let x = cx + 2; x <= cx + 6; x++) if (img.a(x, y) && H(x, y >> 1, 4) > 0.25) img.px(x, y, y % 3 === 0 ? GR[2] : dn(img.get(x, y), 1));
  // shells set into it, a great scallop over the spout, ferns in the crevices
  scallop(img, cx - 5, 16, 5, CR, 1); scallop(img, cx + 8, 34, 4, FC, 2); scallop(img, cx - 9, 36, 4, CR, 1);
  scallop(img, cx + 3, 25, 9, CR, 2);
  fern(img, cx - 10, 26, 4, 1, 3); fern(img, cx + 10, 38, 3, 1, 5); fern(img, cx - 3, 6, 3, 0.8, 7);
  // the gilt spout out of the scallop, verdigris under its lip, and the thread of water falling to the basin
  for (let i = 0; i < 4; i++) { img.px(cx + 3 + i, 23, GILT[i === 3 ? 3 : 2]); img.px(cx + 3 + i, 24, GILT[1]); } img.px(cx + 7, 23, GILT[2]); img.px(cx + 7, 24, GILT[0]);
  img.px(cx + 5, 25, VG[2]); img.px(cx + 5, 26, VG[1]); img.px(cx + 6, 25, VG[1]);
  for (let y = 24; y < wl; y++) { const t = (y - 24) / (wl - 24), X = Math.round(cx + 8 + t * 1.6); img.px(X, y, y % 5 === 0 ? MS[2] : WT[3]); if (y > 26) img.px(X + 1, y, y % 4 === 1 ? CD[3] : MS[1]); }
  // the scallop basin: a ribbed shell dish, its scalloped rim at wl, level water inside it, the ripple where the thread falls
  const top = wl, bot = yb - 4, half = (y) => lerp(19, 6, Math.pow((y - top) / (bot - top), 1.4));
  for (let x = cx - 18; x <= cx + 18; x++) { img.px(x, top, WT[2]); img.px(x, top + 1, WT[1]); } for (let x = cx + 6; x <= cx + 13; x++) img.px(x, top, x % 2 ? MS[2] : CD[3]);
  for (let y = top + 1; y <= bot; y++) { const h = half(y); for (let x = Math.round(cx - h); x < Math.round(cx + h); x++) { const dx = x + 0.5 - cx, a = Math.atan2(dx, (bot + 10 - y)), f = ((a + 2) / 0.16) % 1, u = (x + 0.5 - (cx - h)) / (2 * h);
    let t = 3 + cylTone(u) + (f > 0.72 ? 1 : f < 0.25 ? -1 : 0); if (y === top + 1) t += 1; img.px(x, y, idx(LS, t)); } }
  for (let x = cx - 19; x <= cx + 19; x++) { const k = ((x - cx + 40) % 5), d = k === 2 ? 2 : k === 1 || k === 3 ? 1 : 0; for (let j = 0; j < d; j++) img.px(x, top + 1 - j, idx(LS, 4 + (x > cx ? 1 : 0) - j)); img.px(x, top + 1, idx(LS, (x > cx ? 5 : 4) - (k === 0 ? 1 : 0))); }
  // its foot: a short knot of rock on the ground
  tufa(img, cx, bot + 1, yb, (y) => 5 + (y - bot) * 1.2, 13); moss(img, cx - 8, bot + 1, 16, 3, 0.35, 8, { foot: true });
});

// ---------------------------------------------------------------- 12 a stone pineapple on a pedestal
const stonePineapple = () => mk(28, 54, (img) => {
  const cx = 14, yb = 53;
  // the pedestal: a moulded base, a die with a sunk panel, a moulded cap
  moulding(img, 3, yb - 4, 22, [2, 1, 0, -1, -1], LS, 4); block(img, 5, 34, 18, 15, LS, 3, { seed: 7, damp: 2, hi: 1 });
  for (let y = 37; y < 46; y++) { img.px(8, y, LS[3]); img.px(19, y, LS[5]); } for (let x = 8; x <= 19; x++) { img.px(x, 37, LS[3]); img.px(x, 46, LS[5]); }
  moulding(img, 3, 30, 22, [2, 1, -1, 0], LS, 4); moss(img, 3, 30, 22, 2, 0.35, 3); streak(img, 6, 34, 6, 2, 1, 4); crack(img, 16, 38, 8, 5);
  // the collar of stone leaves curling down over the cap
  for (let x = cx - 10; x < cx + 10; x++) { const k = (x - cx + 20) % 4, d = k === 1 || k === 2 ? 4 : 3; for (let j = 0; j < d; j++) img.px(x, 26 + j, idx(LS, 4 + (j === 0 ? 1 : 0) + (k === 2 ? 1 : k === 0 ? -1 : 0) - (j === d - 1 ? 1 : 0) + (x > cx + 4 ? 1 : x < cx - 6 ? -1 : 0))); }
  // the fruit: an egg of diamond scales, each lit on its upper right, the grooves dark
  const top = 9, bot = 27, rOf = (y) => { const t = (y - top) / (bot - top); return 7.6 * Math.sqrt(Math.max(0, Math.sin(Math.min(1, t * 1.05) * Math.PI))) + 0.4; };
  lathe(img, cx, top, bot - 1, rOf, (x, y, l, u) => { const th = Math.asin(u) * 6.5, a = (th + y) / 4.4, b = (th - y) / 4.4, fa = a - Math.floor(a), fb = b - Math.floor(b);
    let t = 3 + band(l) + (l > 0.2 ? 1 : 0); if (fa < 0.2 || fb < 0.2) t -= 1; else if (fa > 0.62 && fb > 0.55) t += 1; return idx(LS, t); });
  // the crown: stiff spiky leaves radiating from the top of the fruit, the outer ones longest and bent out, the inner short and upright;
  // four of them tipped with gilt (worn off the rest)
  const leaves = [[-2.6, 9, 2.6, 0], [-2.2, 8, 2.4, 1], [-1.85, 7, 2.2, 0], [-1.55, 6, 2, 1], [-1.25, 6, 2, 0], [-0.9, 7, 2.2, 1], [-0.55, 8, 2.4, 0], [-0.3, 9, 2.6, 1]];
  leaves.forEach(([a, len, w, g], k) => { const x0 = cx + Math.cos(a) * 1.5, y0 = 10 + Math.sin(a) * 1.0, bend = Math.cos(a) * 1.6, x1 = x0 + Math.cos(a) * len + bend, y1 = y0 + Math.sin(a) * len + Math.abs(bend) * 0.6;
    limb(img, x0, y0, x1, y1, w, 1, LS, 3 + (Math.cos(a) > 0.2 ? 2 : Math.cos(a) > -0.4 ? 1 : 0)); if (g) img.px(Math.round(x1 - 0.5), Math.round(y1 - 0.5), GILT[Math.cos(a) > 0 ? 3 : 2]); });
});

// ---------------------------------------------------------------- 13 a carriage mounting block
const mountingBlock = () => mk(38, 30, (img) => {
  const yb = 29;
  // three courses of honey stone stepping up to the east; each tread dished by boots in its middle; a jointed block face
  const steps = [[2, 20, 34, 10, 1], [12, 11, 24, 9, 2], [22, 2, 14, 9, 3]];
  for (const [x, y, w, h, seed] of steps) { block(img, x, y, w, h, LS, 3, { seed, damp: seed === 1 ? 2 : 0, chips: true });
    const tx0 = x + 2, tx1 = x + Math.min(w, seed === 3 ? 14 : 10) - 3; for (let i = tx0; i < tx1; i++) { const t = (i - tx0) / (tx1 - tx0), d = Math.sin(t * Math.PI) > 0.55 ? 1 : 0; if (d) { img.px(i, y, 0); img.px(i, y + 1, LS[6]); } }
    for (let j = 1; j < h; j++) img.px(x + Math.round(w * 0.55), y + j, LS[2]); }
  for (let j = 1; j < 9; j++) img.px(26, 2 + j, LS[2]);
  // an iron tethering ring leaded into the top riser
  for (const [dx, dy, t] of [[0, 0, 3], [1, 0, 4], [-1, 1, 2], [2, 1, 4], [-1, 2, 2], [2, 2, 3], [0, 3, 1], [1, 3, 2]]) img.px(31 + dx, 5 + dy, IR[t]); img.px(31, 4, IR[2]); img.px(32, 4, LM[2]);
  streak(img, 31, 9, 6, 2, 1, 5);
  moss(img, 2, 18, 12, 4, 0.4, 3); moss(img, 12, 9, 10, 3, 0.35, 4); moss(img, 2, 27, 34, 3, 0.3, 5, { foot: true });
});

// ---------------------------------------------------------------- 14 a boot scraper leaded into a stone
const bootScraper = () => mk(20, 20, (img) => {
  const yb = 19;
  block(img, 2, 13, 16, 7, LS, 3, { seed: 5, damp: 2 });
  // two square uprights leaded into the stone, each curling OUTWARD at its head into a scroll, the curls tipped with gilt
  for (const [x, d] of [[4, -1], [14, 1]]) { for (let y = 6; y < 13; y++) { img.px(x, y, IR[2]); img.px(x + 1, y, IR[4]); }
    volute(img, x + 0.5 + d * 2.2, 5.2, 2.4, d > 0 ? Math.PI : 0, 0.95, d > 0 ? 1 : -1, IR, 3, 2); img.px(x + (d > 0 ? 3 : -2), 5, GILT[d > 0 ? 3 : 2]); }
  // the blade between them, worn bright on its edge, mud caked on it and dropped under it
  for (let x = 6; x < 14; x++) { img.px(x, 10, IR[5]); img.px(x, 11, IR[3]); img.px(x, 12, IR[2]); }
  for (const [x, y, t] of [[7, 11, 2], [8, 11, 3], [11, 12, 2], [12, 12, 3], [12, 11, 2]]) img.px(x, y, DT[t]);
  for (const x of [4, 5, 14, 15]) img.px(x, 13, LM[x === 5 || x === 15 ? 2 : 1]);
  for (const [x, y, t] of [[7, 13, 2], [8, 13, 3], [9, 13, 2], [11, 13, 3]]) img.px(x, y, DT[t]);
});

// ---------------------------------------------------------------- 15 a carriage guard stone (chasse-roue)
const wheelGuard = () => mk(22, 32, (img) => {
  const yb = 31, path = [[13, 31], [12.6, 24], [11.4, 17], [9.8, 11], [8.6, 6], [8.4, 3.5]], wid = [12, 11, 9.6, 8, 6.4, 5.4];
  for (let k = 0; k + 1 < path.length; k++) limb(img, path[k][0], path[k][1], path[k + 1][0], path[k + 1][1], wid[k], wid[k + 1], ST, 3, { tone: (x, y) => (y > yb - 3 ? -1 : 0) });
  // its rounded head
  for (let y = 0; y < 6; y++) for (let x = 5; x < 12; x++) { const dx = x + 0.5 - 8.4, dy = y + 0.5 - 4.4; if (dx * dx + dy * dy > 8.5) continue; img.px(x, y, idx(ST, 3 + band(lit(dx / 3, dy / 3, 0.6)))); }
  // an iron band round its neck, rust run from it
  for (let x = 4; x < 15; x++) for (const [j, t] of [[0, 3], [1, 2]]) { const y = 10 + j + (x > 10 ? 0 : 0); if (img.a(x, y)) img.px(x, y, IR[t + (x > 10 ? 1 : 0)]); }
  streak(img, 6, 12, 5, 1, 1, 2); for (let j = 12; j < 16; j++) if (img.a(12, j)) img.px(12, j, RU[1]);
  // the hubs have scored its west face at their height: pale scrapes in short raking runs
  for (const [x, y, l] of [[6, 16, 4], [7, 19, 3], [6, 21, 4], [8, 17, 2]]) for (let i = 0; i < l; i++) if (img.a(x + i, y - (i >> 1))) img.px(x + i, y - (i >> 1), ST[i === 0 ? 4 : 5]);
  moss(img, 6, 26, 12, 6, 0.45, 4, { foot: true }); for (let x = 3; x < 20; x++) if (H(x, 2, 3) > 0.5 && !img.a(x, yb)) img.px(x, yb, GR[2]);
});

// ---------------------------------------------------------------- 16 an area railing with a lamp standard
const railLamp = () => mk(64, 98, (img) => {
  const yb = 97, wallTop = 86, std = 51;
  // the dwarf wall: a lit coping over jointed honey ashlar, damp at its foot
  for (let x = 1; x < 63; x += 16) block(img, x, wallTop + 3, Math.min(16, 63 - x), yb - wallTop - 2, LS, 3, { seed: x, damp: 3, hi: 1 });
  moulding(img, 0, wallTop, 64, [2, 1, -1], LS, 4); moss(img, 0, wallTop, 64, 2, 0.25, 6);
  // the railing: square bars with spear heads UP, a top rail and a foot rail, gilt collars and gilt heads; one bar lost, one head lost
  const bars = []; for (let x = 4; x < std - 3; x += 6) bars.push(x);
  bar(img, 2, 50, std - 2, 2, IR, 2); bar(img, 2, 81, std - 2, 2, IR, 2);
  for (const x of bars) { const lost = x === 22, headless = x === 40; for (let y = (headless ? 49 : 45); y < wallTop; y++) { if (lost && y > 52 && y < 80) continue; img.px(x, y, IR[2]); img.px(x + 1, y, IR[4]); }
    if (!lost && !headless) { for (const [dx, dy, t] of [[0, 0, 2], [1, 0, 3], [0, 1, 2], [1, 1, 3], [-1, 2, 1], [0, 2, 2], [1, 2, 3], [2, 2, 3], [-1, 3, 1], [0, 3, 2], [1, 3, 2], [2, 3, 2], [0, 4, 1], [1, 4, 2]]) img.px(x + dx, 39 + dy, GILT[t]); }
    if (!lost) { img.px(x - 1, 54, GILT[1]); img.px(x, 54, GILT[2]); img.px(x + 1, 54, GILT[3]); img.px(x + 2, 54, GILT[2]); }
    streak(img, x, wallTop + 1, 5, 2, 1, x); }
  for (let y = 52; y < 56; y++) { img.px(22, y, IR[2]); img.px(23, y, IR[3]); } for (let y = 77; y < 81; y++) { img.px(22, y, IR[2]); img.px(23, y, IR[3]); }
  // the lamp standard: a fluted iron column on a block, a ring, the lantern bracket and the lantern itself, dark (unlit), a gilt crown
  for (let y = 26; y < wallTop; y++) for (let i = 0; i < 4; i++) img.px(std + i, y, IR[[1, 3, 2, 4][i]]);
  bar(img, std - 1, 76, 6, 10, IR, 2); bar(img, std - 2, 74, 8, 2, IR, 3); for (const y of [47, 60]) { bar(img, std - 1, y, 6, 2, IR, 3); }
  wire(img, [[std - 1, 47], [std - 3, 44], [std - 4, 40]], IR, 3, 1); volute(img, std - 6, 40.5, 2.2, 0, 0.9, -1, IR, 3); wire(img, [[std - 1, 52], [std - 4, 51]], IR, 3, 1);
  // the link snuffer: a cone, mouth up, on a stay out of the column's east side
  wire(img, [[std + 4, 61], [std + 6, 60]], IR, 3, 1); for (let j = 0; j < 8; j++) { const hw = 0.6 + j * 0.42, X = std + 8.5; for (let x = Math.round(X - hw); x < Math.round(X + hw); x++) img.px(x, 63 - j, IR[x > X ? 4 : x > X - hw + 1 ? 3 : 2]); } for (let x = std + 5; x < std + 12; x++) img.px(x, 55, DP[0]);
  // the lantern
  const lx = std + 1.5; for (let j = 0; j < 4; j++) for (let x = Math.round(lx - 1 - j * 1.4); x <= Math.round(lx + 1 + j * 1.4); x++) img.px(x, 7 + j, j === 0 ? GILT[2] : idx(IR, 3 + (x > lx ? 1 : 0) - (j === 3 ? 1 : 0)));
  giltBall(img, lx + 0.5, 4.5, 1.9); for (let x = Math.round(lx - 6); x <= Math.round(lx + 6); x++) { img.px(x, 11, IR[x > lx ? 4 : 3]); img.px(x, 22, IR[x > lx ? 3 : 2]); }
  for (let y = 12; y < 22; y++) { const hw = 6 - (y - 12) * 0.25; for (let x = Math.round(lx - hw); x <= Math.round(lx + hw); x++) { const fr = x === Math.round(lx - hw) || x === Math.round(lx + hw) || x === Math.round(lx); img.px(x, y, fr ? IR[x > lx ? 4 : 2] : (x === Math.round(lx + hw) - 1 && y < 17 ? MS[1] : y > 19 ? DP[3] : DP[2])); } }
  for (let j = 0; j < 4; j++) for (let x = Math.round(lx - 2 + j * 0.5); x <= Math.round(lx + 2 - j * 0.5); x++) img.px(x, 23 + j, IR[x > lx ? 3 : 2]);
});

// ---------------------------------------------------------------- 17 a wrought-iron garden settee
const ironSettee = () => mk(58, 44, (img) => {
  const yb = 43, seat = 24, L = 6, Rr = 51;
  // the back uprights rising from the hind legs (a step darker, behind), the camel-backed top rail
  for (const x of [L + 3, Rr - 3]) for (let y = 9; y <= yb; y++) { img.px(x, y, IR[1]); img.px(x + 1, y, IR[2]); }
  wire(img, [[L + 3, 11], [17, 8], [29, 5], [41, 8], [Rr - 2, 11]], IR, 3, 2);
  // the back filled with interlaced arches (Regency): upright bars every 4 px, a half-round arch springing over every second interval,
  // the arches crossing in points; a gilt ball on the crest, gilt rosettes on the uprights' heads
  for (let x = L + 5; x <= Rr - 5; x += 6) { const top = Math.round(lerp(10, 6.5, 1 - Math.abs((x - 29) / 23))) + 3; for (let y = top; y < seat - 2; y++) { img.px(x, y, IR[2]); img.px(x + 1, y, IR[3]); } }
  for (let x = L + 5; x + 12 <= Rr - 4; x += 6) arcBar(img, x + 6.5, 19, 6, -Math.PI, 0, 1.3, 1.3, IR, 3);
  for (let x = L + 4; x <= Rr - 4; x++) { img.px(x, 17, IR[2]); }
  giltBall(img, 29.5, 3.4, 1.8); for (const x of [L + 3, Rr - 3]) { giltBall(img, x + 1, 8.4, 1.5, { max: 2 }); }
  // the seat: its slats seen edge-on behind a lit front rail, an apron of rings under it
  for (let x = L; x <= Rr; x++) { img.px(x, seat - 2, IR[3]); img.px(x, seat - 1, IR[1]); img.px(x, seat, IR[4]); img.px(x, seat + 1, IR[2]); img.px(x, seat + 6, IR[3]); img.px(x, seat + 7, IR[1]); }
  for (let x = L + 3; x < Rr - 3; x += 4) for (const [dx, dy, t] of [[1, 2, 3], [2, 2, 4], [0, 3, 2], [3, 3, 4], [0, 4, 2], [3, 4, 3], [1, 5, 2], [2, 5, 2]]) img.px(x + dx, seat + dy, IR[t]);
  // the front legs, splayed scrolls on pad feet, and the arms: a scroll over each front leg and a bar back to the upright
  for (const [x, d] of [[L, -1], [Rr - 1, 1]]) { wire(img, [[x + 1, seat], [x + 1 - d * 0.5, 32], [x + 1 + d * 1, 38], [x + 1 + d * 2, 42]], IR, d > 0 ? 3 : 2, 3);
    for (let i = -1; i < 3; i++) img.px(x + d * 2 + i, yb, IR[i > 0 ? 3 : 2]);
    wire(img, [[x + 1, seat - 2], [x + 1, 18]], IR, 3, 2); volute(img, x + 1 + d * 1.6, 17, 2.4, d > 0 ? 0 : Math.PI, 0.9, d > 0 ? -1 : 1, IR, 3, 1); img.px(x + 1 + d * 2, 17, GILT[d > 0 ? 3 : 2]);
    wire(img, [[x + 1, 16], [x + 1 - d * 3, 14]], IR, 3, 1); }
  // rust blooming through the black paint where the rain sits, in small clusters
  for (const [x, y] of [[12, 23], [30, 24], [44, 22], [7, 33], [50, 36], [26, 6]]) { if (img.a(x, y)) img.px(x, y, RU[1]); if (img.a(x + 1, y)) img.px(x + 1, y, RU[2]); }
});

export const ITEMS = [
  item('sf_toppled_urn', 'Toppled garden urn', toppledUrn),
  item('sf_tufa_fountain', 'Grotto fountain of tufa and shells', tufaFountain),
  item('sf_stone_pineapple', 'Stone pineapple on a pedestal', stonePineapple),
  item('sf_mounting_block', 'Carriage mounting block', mountingBlock),
  item('sf_boot_scraper', 'Boot scraper', bootScraper),
  item('sf_wheel_guard', 'Carriage guard stone', wheelGuard),
  item('sf_rail_lamp', 'Area railing with a lamp standard', railLamp),
  item('sf_iron_settee', 'Wrought-iron garden settee', ironSettee),
];
