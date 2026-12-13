// Chapel parallax, part D: oculi, candle stands, hammerbeam, royal pew, stair turret, apse glass, mosaic, pew ends.
import { Tx, W, at, hash, E, Mb, St, Dp, Wd, Ir, Gd, Bz, Fl, Sk, lit, pool, shade, ashlar, ring, plinth, shaft, lancet, roundArch, paste, skyBands, moon, flame,
  Glass, GPAL, lancetGlass, glassPaint, leafCap, pier, corbel, boss, pinnacle, oak, raven, votiveStand, fleur, glassLight, fillP, rectP, ogee, spr, chainV } from './_parallax_kit.mjs';
import { stringCourse, glazed } from './_parallax_a.mjs';
const CP = E.carpet, Wx = E.wax, Vd = E.verdigris, GV = E.glassV, Pl = E.pool, Hl = E.hall, Gl = E.glass;
const bar = (T, x0, y0, x1, y1, w, fn) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; T.poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], fn); };

// a round light: a Glass disc, sectors / lobes by kind, a stone ring round it
function oculus(T, cx, cy, r, kind, sd) { const w = 2 * r + 3, g = new Glass(w, w), c0 = r + 1, inD = (x, y, rr) => Math.hypot(x + 0.5 - c0 - 0.5, y + 0.5 - c0 - 0.5) < rr;
  g.pred((x, y) => inD(x, y, r), 1);
  const cols = [3, 2, 4, 6, 7, 8, 5, 10];
  if (kind === 'wheel') { const n = 8; g.pred((x, y) => { if (!inD(x, y, r)) return false; const a = Math.atan2(y - c0, x - c0), k = Math.floor((a + Math.PI) / (2 * Math.PI) * n); return (k & 1) === 0; }, 3); g.pred((x, y) => inD(x, y, r * 0.28), 8); g.pred((x, y) => inD(x, y, r) && !inD(x, y, r - 3), 4);
    for (let k = 0; k < n; k++) { const a = (k + 0.5) * 2 * Math.PI / n, px = c0 + Math.cos(a) * r * 0.62, py = c0 + Math.sin(a) * r * 0.62; g.pred((x, y) => Math.hypot(x - px, y - py) < r * 0.14, k & 1 ? 8 : 6); } }
  else if (kind === 'foil') { const n = [4, 6, 5, 3][sd % 4]; for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n - Math.PI / 2, px = c0 + Math.cos(a) * r * 0.5, py = c0 + Math.sin(a) * r * 0.5; g.pred((x, y) => inD(x, y, r - 1) && Math.hypot(x - px, y - py) < r * 0.42, [3, 7, 5, 8][k % 4]); } g.pred((x, y) => inD(x, y, r * 0.2), 4); }
  else if (kind === 'cross') { g.pred((x, y) => inD(x, y, r) && (Math.abs(x - c0) < r * 0.2 || Math.abs(y - c0) < r * 0.2), 3); g.pred((x, y) => inD(x, y, r * 0.3), 8); g.pred((x, y) => inD(x, y, r) && !inD(x, y, r - 3), 4); }
  else if (kind === 'eye') { g.pred((x, y) => inD(x, y, r * 0.55), 6); g.pred((x, y) => inD(x, y, r * 0.35), 8); g.pred((x, y) => inD(x, y, r * 0.16), 7); g.pred((x, y) => inD(x, y, r) && !inD(x, y, r - 4) && (Math.floor(Math.atan2(y - c0, x - c0) * 4) & 1), 4); }
  // the stone ring and spoke bars
  const t = Math.max(4, Math.round(r * 0.22)); for (let y = cy - r - t; y <= cy + r + t; y++) for (let x = cx - r - t; x <= cx + r + t; x++) { const d = Math.hypot(x + 0.5 - cx - 0.5, y + 0.5 - cy - 0.5); if (d >= r && d < r + t) { const u = (x - cx) / r, v = (y - cy) / r; T.px(x, y, at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0) - (d > r + t - 1.3 ? 1 : 0) + ((Math.floor(Math.atan2(y - cy, x - cx) * 6) % 2) ? 0.3 : 0))); } }
  g.render(T, cx - c0, cy - c0, GPAL, { seed: sd, dim: -0.5, p: 5 });
  if (kind === 'wheel') for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; for (let i = 3; i < r; i++) T.px(Math.round(cx + Math.cos(a) * i), Math.round(cy + Math.sin(a) * i), at(Mb, 4.2)); }
}
export function oculiWall() { const H = 208, T = new Tx(H), FL = 184; ashlar(T, 0, 0, W, FL, St, 3.1, { seed: 171, ws: [16, 24, 32] });
  const list = [[40, 80, 20, 'wheel'], [104, 112, 14, 'foil'], [170, 78, 28, 'wheel'], [244, 118, 18, 'eye'], [310, 74, 24, 'foil'], [376, 116, 15, 'cross'], [436, 80, 22, 'wheel'], [494, 118, 12, 'foil']];
  list.forEach(([cx, cy, r, kd], k) => { oculus(T, cx, cy, r, kd, k + 1); glassLight(T, cx - r + 4, cy + r + 8, Math.round(r * 1.2), 22, -0.4, -1 + (k % 2)); });
  // between and under: pilaster strips, a blind trefoil dado, a long stone bench of 18 px seat height
  for (let k = 0; k < 4; k++) { const px = 128 * k + 72; shaft(T, px, 8, 154, 5, Mb, 4, { cap: 0, base: 0 }); leafCap(T, px, 2, 10, 6, Mb, 4.4, k); }
  stringCourse(T, 140, Mb, 4.4, 3);
  for (let y = 144; y < 166; y++) for (let x = 0; x < W; x++) { const q = x % 16, a = lancet(8, 156, 6); T.px(x, y, at(E.deep, a(q, y) ? 1.0 : 2.8 + (q === 0 ? -1 : 0))); }
  for (let y = FL - 18; y < FL; y++) for (let x = 0; x < W; x++) { const q = x % 64; if (y < FL - 14) T.px(x, y, at(Mb, 4.6 + (y === FL - 18 ? 1.2 : 0) + (q === 0 ? -1 : 0))); else if (q < 8 || (q > 56)) T.px(x, y, at(Mb, 3.2 + (q > 56 ? -0.6 : 0.6) + (y > FL - 3 ? -0.8 : 0))); }
  plinth(T, FL, H, St, 4.4, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 18 candle stands
function herse(T, cx, yb, tiers, sd) { const tw = (t) => 12 + t * 10, ty = (t) => yb - 18 - t * 14; for (const s of [-1, 1]) { bar(T, cx + s * 3, yb, cx + s * (tw(tiers - 1) / 2 + 2), ty(tiers - 1) + 1, 2, (x, y) => at(Ir, 3.2 + (s > 0 ? 0.6 : -0.4))); } T.rect(cx - 1, yb - 20, 3, 20, at(Ir, 3)); T.rect(cx - 7, yb - 2, 15, 2, at(Ir, 3.4)); T.rect(cx - 4, yb - 4, 9, 2, at(Ir, 2.6));
  for (let t = 0; t < tiers; t++) { const w = tw(t), y = ty(t), n = 3 + t * 2; T.rect(cx - w / 2 - 2, y, w + 5, 2, at(Ir, 3.2)); T.rect(cx - w / 2 - 2, y, w + 5, 1, at(Ir, 4.6)); for (let k = 0; k < n; k++) { const px = Math.round(cx - w / 2 + 1 + k * (w - 2) / (n - 1)), h = 4 + Math.floor(hash(k + t * 9, 5, sd) * 4), on = hash(k, t + 4, sd) > 0.3; T.rect(px - 1, y - h, 2, h, at(Wx, 1.5 + (k & 1) * 0.5)); T.px(px, y - h - 1, on ? at(Fl, 3.2) : at(Ir, 1)); if (on) T.px(px, y - h - 2, at(Fl, 2)); T.px(px - 1, y + 2 + (k % 3), at(Wx, 1)); } } }
export function candleStands() { const H = 208, T = new Tx(H), FL = 184; ashlar(T, 0, 0, W, FL, E.deep, 2.6, { seed: 181, ws: [24, 32] });
  // painted wall above a dark wainscot; a great pointed recess behind the central stand
  for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) T.px(x, y, at(CP, y < 2 || y > 19 ? 0.8 : 1 + ((x % 16) < 8 && y > 6 && y < 15 ? 0.6 : 0)));
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, L = lancet(cx, 96, 40); fillP(T, (x, y) => L(x, y) && y < FL, cx - 40, 14, cx + 41, FL, (x, y) => at(E.deep, !L(x - 1, y) || !L(x + 1, y) ? 0.2 : 0.8 + (hash(x >> 3, y >> 3, k) > 0.9 ? 0.4 : 0))); ring(T, 'lancet', cx, 96, 40, 6, FL, St, 4.0, { seed: k + 40, n: 8 }); }
  const spec = [[64, 3], [192, 2], [320, 3], [448, 2]];
  spec.forEach(([cx, tiers], k) => { herse(T, cx, FL, tiers, k + 3); pool(T, cx, FL - 40, 38, 40, 3, { dither: 0.7 }); });
  // small desk stands and a single tall stand between
  for (const [cc, hh, nn] of [[128, 40, 5], [256, 52, 3], [384, 36, 4], [490, 44, 5], [20, 36, 3]]) { votiveStand(T, cc, FL, hh, nn, cc); pool(T, cc, FL - hh - 6, 20, 20, 2, { dither: 0.6 }); }
  // a red sanctuary lamp on an iron bracket from the wall, hung by a chain from its arm
  for (const lx of [160, 416]) { T.rect(lx, 24, 3, 4, at(Ir, 3.4)); T.rect(lx - 10, 26, 24, 2, at(Ir, 3.6)); T.rect(lx - 10, 26, 3, 4, at(Ir, 3)); chainV(T, lx - 8, 29, 44, Ir, 3); T.rect(lx - 12, 44, 9, 8, at(E.glassR, 2.4)); T.rect(lx - 12, 44, 9, 1, at(Ir, 4)); T.rect(lx - 12, 52, 9, 1, at(Ir, 2)); T.rect(lx - 9, 46, 3, 4, at(Fl, 2.4)); pool(T, lx - 8, 48, 18, 18, 2, { dither: 0.6 }); }
  plinth(T, FL, H, St, 3.6, { slab: 32 }); for (let y = FL + 8; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 2.0 + (y % 8 === 0 ? -0.8 : 0) + (hash(x >> 4, y >> 3, 5) > 0.82 ? 0.6 : 0)));
  for (let q = 0; q < 9; q++) { const px = 50 + q * 52, w = 8 + (q % 3) * 3; T.rect(px, FL + 2, w, 2, at(Wx, 0.6)); } return T; }

// ---------------------------------------------------------------- 19 hammerbeam
function angelFig(T, cx, y, s) { T.poly([[cx - 2, y + 8], [cx - 12, y - 6], [cx - 10, y + 14], [cx - 3, y + 14]], (x) => at(Wd, 3.4)); T.poly([[cx + 2, y + 8], [cx + 12, y - 6], [cx + 10, y + 14], [cx + 3, y + 14]], (x) => at(Wd, 4.6));
  T.poly([[cx - 4, y + 7], [cx + 4, y + 7], [cx + 6, y + 24], [cx - 6, y + 24]], (x, yy) => at(Wd, 3.6 + (x > cx ? 0.8 : -0.4) + (((x - cx + 20) % 4) < 1 ? -0.7 : 0))); T.ellipse(cx, y + 3, 3.4, 3.8, (x, yy, u) => at(Wd, 4.6 + (u > 0.2 ? 0.8 : 0))); T.ellipse(cx, y + 3, 6, 6, (x, yy, u, v) => (Math.hypot(u, v) > 0.8 ? at(Gd, 3) : 0)); T.rect(cx - 2, y + 12, 5, 4, at(Wd, 4.8)); }
export function hammerbeamBay() { const H = 240, T = new Tx(H), FL = 212;
  // boarded roof behind, painted blue between rafters, with gilt stars
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) { const q = (x + 8) % 16; T.px(x, y, at(E.deep, 1.6 + (q === 0 ? -1 : q > 11 ? 0.4 : 0) + (hash(x >> 4, y >> 4, 3) > 0.9 ? 0.4 : 0) - y / 400)); }
  for (let k = 0; k < 9; k++) { const sx = 20 + k * 56, sy = 24 + (k % 3) * 28 + 40; for (let q = 0; q < 3; q++) { T.px(sx + q * 18, sy + (q % 2) * 12, at(Gd, 2.6)); T.px(sx + q * 18 - 1, sy + (q % 2) * 12, at(Gd, 1.8)); T.px(sx + q * 18 + 1, sy + (q % 2) * 12, at(Gd, 1.8)); T.px(sx + q * 18, sy + (q % 2) * 12 - 1, at(Gd, 1.8)); T.px(sx + q * 18, sy + (q % 2) * 12 + 1, at(Gd, 1.8)); } }
  const truss = (c, half) => { const x0 = c - half, x1 = c + half, hb = 128, ap = 10;
    const beam = (xa, ya, xb, yb, w, tn) => bar(T, xa, ya, xb, yb, w, (x, y) => at(Wd, tn + (x > (xa + xb) / 2 ? 0.7 : -0.3) + (y < Math.min(ya, yb) + 2 ? 0.5 : 0)));
    for (const s of [-1, 1]) { const wx = c + s * half, hx = c + s * (half - 56);
      // wall post on a stone corbel, the lower arch brace up to the hammerbeam's inner end, the hammerbeam, the hammer post, the principal and the upper arch brace
      for (let y = hb; y < 196; y++) for (let i = -4; i <= 4; i++) T.px(wx + i, y, at(Wd, 3 + (i > 1 ? 0.8 : i < -2 ? -1 : 0))); corbel(T, wx, 196, 24, 14, St, 4);
      beam(wx - s * 2, 186, hx, hb + 14, 7, 2.6);
      for (let y = hb - 2; y < hb + 12; y++) for (let x = Math.min(wx, hx) - 2; x < Math.max(wx, hx) + 3; x++) T.px(x, y, at(Wd, 3 + (y === hb - 2 ? 1.4 : y > hb + 9 ? -1.2 : 0) + (x % 16 === 0 ? -0.5 : 0)));
      for (let y = 70; y < hb; y++) for (let i = -4; i <= 4; i++) T.px(hx + i, y, at(Wd, 3 + (i > 1 ? 0.8 : i < -2 ? -1 : 0)));
      beam(wx, hb - 2, c, ap, 8, 3.2); beam(hx + s * 2, hb - 10, c + s * 28, 44, 6, 2.6);
      // a pierced spandrel between the upper brace, the hammer post and the principal
      fillP(T, (x, y) => y > 62 && y < hb - 14 && Math.abs(x - hx) > 5 && Math.abs(x - hx) < 36 && ((x + y) % 8 < 4) && (Math.abs(x - (hx + s * 30)) + (y - 84) * 0.5 < 22), Math.min(hx, hx + s * 36) - 2, 60, Math.max(hx, hx + s * 36) + 2, hb - 10, (x, y) => at(Wd, 2.2 + (x > c ? 0.4 : -0.2)));
      // the carved angel on the beam end, standing against the hammer post, wings up
      angelFig(T, hx - s * 14, hb - 30, s);
      for (let y = hb - 3; y < hb + 13; y++) for (let x = wx - s * 6; x !== wx + s * 6; x += s) T.px(x, y, at(St, 3.6 + (y === hb - 3 ? 1.4 : 0))); }
    for (let x = c - 28; x < c + 29; x++) for (let j = 0; j < 7; j++) T.px(x, 40 + j, at(Wd, 3 + (j === 0 ? 1.4 : j > 4 ? -1.2 : 0)));
    for (let k = 0; k < 3; k++) T.rect(c - 5, 10 - 0 + k * 0, 11, 8, at(Wd, 2.6 + (k ? 0 : 0))); };
  truss(128, 112); truss(384, 112);
  boss(T, 128, 76, 6, Wd, 3.6, { R2: Gd, b2: 3, petals: 6 }); boss(T, 384, 76, 6, Wd, 3.6, { R2: Gd, b2: 3, petals: 8 });
  plinth(T, FL, H, St, 3.6); return T; }

// ---------------------------------------------------------------- 20 royal pew
export function royalPew() { const H = 224, T = new Tx(H), FL = 208; ashlar(T, 0, 0, W, FL, St, 3.0, { seed: 191, ws: [16, 24, 32] });
  const x0 = 64, x1 = 456, py = 150;   // gallery apron top
  // behind: the chancel wall with a tall window the pew looks onto
  glazed(T, 40, 56, 14, 108, 'saint', 3, { t: 5, sill: 3, dim: -0.9 }); glazed(T, 488, 56, 14, 108, 'bishop', 4, { t: 5, sill: 3, dim: -0.9 });
  // the pew box: panelled apron with gilt roundels, a glazed lattice front in four lights, a pelmet and canopy with the arms
  for (let y = py; y < FL - 40; y++) for (let x = x0; x < x1; x++) { const q = (x - x0) % 49; T.px(x, y, at(Wd, 2.4 + (q < 2 ? -1 : q > 46 ? 1 : 0) + (y === py ? 1.8 : 0) + (y > FL - 44 ? -0.6 : 0))); }
  for (let k = 0; k < 0; k++) { const cx = x0 + 24 + k * 49; T.ellipse(cx, py + 18, 9, 9, (x, y, u, v) => at(Wd, 1.0 + (u * 0.5 - v * 0.7 > 0.3 ? 0.6 : 0) + (Math.hypot(u, v) > 0.8 ? 0.8 : 0))); T.ellipse(cx, py + 18, 3, 3, (x, y, u) => at(Gd, 2.8 + (u > 0.2 ? 1 : 0))); }
  for (let x = x0 - 4; x < x1 + 4; x++) for (let j = 0; j < 6; j++) T.px(x, py - j - 0, at(Wd, [4.6, 3.6, 3, 2.4, 1.8, 1.0][5 - j]));
  const wy = 78, wh = py - 6 - wy; for (let k = 0; k < 8; k++) { const lx = x0 + 3 + k * 49, lw = 43; for (let y = wy; y < wy + wh; y++) for (let x = lx; x < lx + lw; x++) { const lat = ((x - lx + y) % 7 === 0 || ((x - lx - y) % 7 + 7) % 7 === 0); T.px(x, y, at(lat ? Ir : Gl, lat ? 1.4 : 1.0 + (x > lx + lw * 0.6 ? 0.5 : 0) + (hash((x - lx + y) / 7 | 0, ((x - lx - y) / 7) | 0, k) > 0.7 ? 0.5 : 0))); } for (let x = lx - 1; x <= lx + lw; x++) { T.px(x, wy - 1, at(Wd, 4)); T.px(x, wy + wh, at(Wd, 1.4)); } for (let y = wy; y < wy + wh; y++) { T.px(lx - 1, y, at(Wd, 1.8)); T.px(lx + lw, y, at(Wd, 4)); } }
  for (let k = 0; k <= 8; k++) { const px = x0 + 1 + k * 49; for (let y = wy - 8; y < py; y++) for (let i = 0; i < 5; i++) T.px(px - 2 + i, y, at(Wd, 3 + (i < 1 ? -1.2 : i > 2 ? 1.2 : 0))); if (k < 8) pinnacle(T, px, wy - 6, 22, 5, Wd, 3.8); }
  // a curtain half drawn in the third light: velvet in folds, a gilt rod and tassel
  { const lx = x0 + 3 + 2 * 49; T.rect(lx - 2, wy, 47, 3, at(Gd, 3)); for (let y = wy + 3; y < wy + 40; y++) for (let x = lx; x < lx + 20; x++) { const q = (x - lx) % 5, wv = y > wy + 30 ? (x - lx > 15 ? 0 : 1) : 1; if (wv) T.px(x, y, at(CP, 2.2 + (q < 1 ? -1 : q > 3 ? 0.8 : 0) - (y > wy + 34 ? 0.5 : 0))); } T.rect(lx + 18, wy + 36, 3, 4, at(Gd, 3)); T.rect(lx + 19, wy + 40, 1, 6, at(Gd, 2)); }
  // canopy: a deep cornice, pelmet and a central cartouche: shield of lilies under a crown, a bell above
  for (let x = x0 - 8; x < x1 + 8; x++) for (let j = 0; j < 9; j++) T.px(x, wy - 30 + j, at(Wd, [4.8, 3.8, 3.2, 2.6, 2.2, 1.8, 1.4, 1, 0.6][j] + (j >= 2 && j <= 5 && (x % 8) < 2 ? 0.8 : 0)));
  const cx = 260; for (let j = 0; j < 26; j++) { const hw = Math.round(24 - Math.pow(j / 25, 2) * 10 + 0.5); for (let i = -hw; i <= hw; i++) T.px(cx + i, wy - 22 - 26 + 26 - 26 + j + 0, at(Wd, 3.2 + (i > 6 ? 0.8 : i < -8 ? -0.8 : 0))); }
  const sy = wy - 28, shieldW = 22; fillP(T, () => true, cx - shieldW / 2, sy - 20, cx + shieldW / 2, sy, (x, y) => at(E.glass, 1.8 + (x > cx ? 0.6 : 0))); for (let i = -2; i <= 2; i++) T.rect(cx + i * 7 - 1, sy - 16, 3, 4, at(Gd, 3.2));
  for (let x = cx - shieldW / 2; x < cx + shieldW / 2; x++) { T.px(x, sy - 20, at(Gd, 3.6)); T.px(x, sy - 1, at(Gd, 2)); } for (let y = sy - 20; y < sy; y++) { T.px(cx - shieldW / 2, y, at(Gd, 2)); T.px(cx + shieldW / 2 - 1, y, at(Gd, 3.6)); }
  T.rect(cx - 5, sy - 28, 11, 6, at(Gd, 3)); for (let i = 0; i < 4; i++) T.px(cx - 5 + i * 3, sy - 31, at(Gd, 3.6)); bell(T, cx, sy - 42, Gd);
  // the steps up from the nave on the left: four risers of 16, a handrail on turned balusters
  for (let k = 0; k < 4; k++) { const sx = 4 + k * 14, sy2 = FL - (k + 1) * 11; T.rect(sx, sy2, 60 - k * 14, 11, at(St, 4 + k * 0.1)); T.rect(sx, sy2, 60 - k * 14, 1, at(St, 5.6)); T.rect(sx, sy2 + 10, 60 - k * 14, 1, at(St, 2.4)); }
  for (let q = 0; q < 5; q++) T.rect(6 + q * 10, FL - 66 + q * 9 - 4 + 0, 2, 44 - q * 9 + 2, at(Wd, 3)); bar(T, 6, FL - 70, 56, FL - 100 + 30 + 0, 3, (x) => at(Wd, 4));
  for (let y = FL - 58; y < FL - 12; y += 11) {}
  for (let y = FL - 40; y < FL; y++) for (let x = x0 - 4; x < x1 + 4; x++) T.px(x, y, at(Wd, 1.8 + (y === FL - 40 ? 1.6 : 0) + (((x - x0) % 49) === 0 ? -0.8 : 0)));
  plinth(T, FL, H, St, 4.2, { slab: 32 }); return T; }
function bell(T, cx, y, R) { for (let j = 0; j < 10; j++) { const hw = j < 2 ? 1 : j < 7 ? 2 + Math.floor(j / 3) : 5; for (let i = -hw; i <= hw; i++) T.px(cx + i, y + j, at(R, 2.4 + (i > 0 ? 1 : -0.4))); } T.px(cx, y + 11, at(R, 1)); T.px(cx, y - 1, at(R, 3)); }

// ---------------------------------------------------------------- 21 stair turret
export function stairTurret() { const H = 240, T = new Tx(H), FL = 214; ashlar(T, 0, 0, W, FL, St, 2.6, { seed: 201, ws: [16, 24, 32] });
  const turret = (cx, r, top, sd) => { for (let y = top; y < FL; y++) { const rr = r; const rowOff = ((y - top) >> 3) & 1, ry = (y - top) % 8; for (let x = cx - rr; x < cx + rr; x++) { const u = (x + 0.5 - cx) / rr, a = Math.asin(Math.max(-1, Math.min(1, u))), arc = a * rr, bk = Math.floor((arc + 200 + rowOff * 8) / 16), hv = hash(bk, (y - top) >> 3, sd);
        let t = 3.4 + (u < -0.65 ? -1.6 : u < -0.2 ? -0.8 : u > 0.62 ? 1.2 : u > 0.2 ? 0.6 : 0) + (hv > 0.82 ? 0.5 : hv < 0.15 ? -0.5 : 0); if (ry === 7) t -= 1.2; else if (ry === 0) t += 0.6; if (Math.abs(((arc + 200 + rowOff * 8) % 16)) < 1 && ry < 7) t -= 1; T.px(x, y, at(St, t)); } }
    // corbelled parapet and a conical lead cap
    for (let y = top - 6; y < top; y++) for (let x = cx - r - 5 + (top - y - 1); x < cx + r + 5 - (top - y - 1); x++) T.px(x, y, at(St, 3.6 + (y === top - 6 ? 1.4 : y === top - 1 ? -1.6 : 0) + ((x - cx) > r * 0.4 ? 0.6 : 0)));
    const ch = Math.round(r * 1.5); for (let j = 0; j < ch; j++) { const hw = Math.round((r + 3) * (1 - j / ch)); for (let i = -hw; i <= hw; i++) T.px(cx + i, top - 7 - j, at(Vd, 0.8 + (i > hw * 0.3 ? 1 : i < -hw * 0.4 ? -0.6 : 0.2) + (j % 6 === 0 ? -0.5 : 0))); } T.rect(cx, top - 7 - ch - 6, 1, 8, at(Ir, 3)); T.px(cx, top - 7 - ch - 7, at(Gd, 3.4));
    // arrow loops climbing the spiral round the face: foreshortened toward the edge
    for (let k = 0; k < 7; k++) { const th = -1.25 + k * 0.5, u = Math.sin(th), vis = Math.cos(th); if (vis < 0.3) continue; const sx = Math.round(cx + u * r), sy = FL - 34 - k * 22, sw = Math.max(1, Math.round(1 + vis * 1.6)); for (let y = sy; y < sy + 13; y++) for (let i = -sw; i <= sw; i++) T.px(sx + i, y, at(E.deep, 0.4 + (i > 0 ? 0.3 : 0))); for (let i = -sw - 1; i <= sw + 1; i++) { T.px(sx + i, sy - 1, at(St, 5)); T.px(sx + i, sy + 13, at(St, 2)); } if (k === 2) { T.px(sx, sy + 5, at(E.flame, 1.4)); T.px(sx, sy + 6, at(E.flame, 0.8)); } }
    // the foot: a pointed door with strap hinges, a step
    const dx = cx + 8, L = lancet(dx, FL - 52, 14); fillP(T, (x, y) => L(x, y) && y < FL, dx - 14, FL - 90, dx + 15, FL, (x, y) => { const q = (x - dx + 20) % 7; return at(Wd, 2.2 + (q < 1 ? -1 : q > 5 ? 0.6 : 0) + (!L(x - 1, y) || !L(x, y - 1) ? -1 : 0)); }); ring(T, 'lancet', dx, FL - 52, 14, 5, FL, Mb, 4.2, { seed: sd, n: 5 });
    for (const fy of [FL - 44, FL - 18]) { T.rect(dx - 13, fy, 27, 3, at(Ir, 2.6)); T.px(dx - 10, fy + 1, at(Ir, 5)); T.px(dx + 8, fy + 1, at(Ir, 5)); } T.rect(dx + 7, FL - 30, 3, 3, at(Ir, 4.6)); for (let q = 0; q < 2; q++) T.rect(dx - 20 + q * 3, FL - 3 - q * 3, 42 - q * 6, 3, at(St, 4.2 + q * 0.2)); };
  turret(104, 46, 98, 1); turret(372, 40, 112, 2);
  // a lamp between them on a bracket
  T.rect(232, 112, 4, 4, at(Ir, 3.4)); T.rect(232, 114, 18, 2, at(Ir, 3.6)); chainV(T, 248, 116, 124, Ir, 3); T.rect(244, 124, 9, 11, at(Ir, 2)); T.rect(246, 126, 5, 7, at(E.flame, 2.2)); T.rect(247, 128, 3, 3, at(E.flame, 3.4)); T.rect(243, 123, 11, 2, at(Ir, 4)); pool(T, 249, 130, 28, 28, 3, { dither: 0.7 });
  plinth(T, FL, H, St, 4.2, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 22 apse glass
export function apseGlass() { const H = 256, T = new Tx(H), FL = 232; ashlar(T, 0, 0, W, FL, Mb, 3.2, { seed: 211, ws: [16, 24, 32], v: 0.7 });
  // five lights round the apse, foreshortened toward the ends; the centre one widest and brightest
  const lights = [[100, 15, 'bands', 100], [162, 20, 'saint', 84], [256, 27, 'medal', 70], [350, 20, 'king', 84], [412, 15, 'lilies', 100]];
  for (const [cx, hw, kd, ys] of lights) glazed(T, cx, ys, hw, 190, kd, cx, { t: Math.round(hw * 0.3) + 2, sill: 4, dim: kd === 'medal' ? 0.2 : -0.5, p: 6 });
  // the shafts between, thicker toward the middle
  for (const [px, w] of [[64, 5], [128, 7], [205, 8], [307, 8], [384, 7], [448, 5]]) { shaft(T, px, 30, 196, w, Mb, 4.1, { cap: 0, base: 0 }); leafCap(T, px, 22, w + 6, 8, Mb, 4.5, px); }
  // wall arches above: wall ribs between the shafts
  for (let k = 0; k < 5; k++) { const a = [64, 128, 205, 307, 384, 448], hw = (a[k + 1] - a[k]) / 2 - 3; ring(T, 'lancet', (a[k] + a[k + 1]) / 2, 30, hw, 3, 30, Mb, 4.4, { n: 4, seed: k }); }
  stringCourse(T, 196, Mb, 4.6, 3);
  // the blind arcade below, trefoil-headed, with an altar in the middle
  for (let y = 199; y < FL; y++) for (let x = 0; x < W; x++) { const q = x % 16, a = lancet(8, 218, 6); T.px(x, y, at(E.deep, a(q, y) ? 1.4 + (x > 256 && x < 262 ? 0 : 0) : 3 + (q === 0 ? -1.4 : q > 12 ? 0.6 : 0))); }
  const ax = 222; T.rect(ax, FL - 40, 68, 3, at(Mb, 5.4)); T.rect(ax + 2, FL - 37, 64, 36, at(CP, 2.2)); for (let y = FL - 37; y < FL - 2; y++) for (let x = ax + 2; x < ax + 66; x++) { const q = (x - ax) % 6; T.px(x, y, at(CP, 2.2 + (q < 1 ? -1 : q > 4 ? 0.7 : 0))); } for (let x = ax + 2; x < ax + 66; x++) T.px(x, FL - 3, at(Gd, 2.6)); T.rect(ax + 30, FL - 34, 8, 22, at(Gd, 2.6)); T.rect(ax + 26, FL - 28, 16, 3, at(Gd, 2.6));
  for (const dx of [-8, 76]) { T.rect(ax + dx + 0, FL - 56, 2, 14, at(Gd, 2.6)); T.rect(ax + dx - 2, FL - 42, 6, 2, at(Gd, 3)); T.rect(ax + dx - 1 + 0, FL - 62, 3, 7, at(Wx, 1.8)); T.px(ax + dx, FL - 64, at(Fl, 3)); T.px(ax + dx, FL - 63, at(Fl, 2)); }
  glassLight(T, 236, FL - 46, 30, 12, -0.6, 0);
  plinth(T, FL, H, Mb, 3.6, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 23 mosaic apse
function tess(T, g, x0, y0, pal, o = {}) { const c = 3; for (let cy = 0; cy * c < g.h; cy++) for (let cx = 0; cx * c < g.w; cx++) { const id = g.get(cx * c + 1, cy * c + 1); if (!id || !pal[id]) continue; const [R, b] = pal[id], hv = hash(cx, cy, o.seed || 3), t = b + (hv > 0.82 ? 0.9 : hv < 0.16 ? -0.8 : 0) + ((cx * c - g.w / 2) * 0.5 / g.w - (cy * c - g.h / 2) * 0.6 / g.h > 0.3 ? 0.5 : 0);
  for (let j = 0; j < c; j++) for (let i = 0; i < c; i++) T.px(x0 + cx * c + i, y0 + cy * c + j, j === c - 1 || i === c - 1 ? at(R, b - 1.6) : at(R, t + (j === 0 ? 0.3 : 0))); } }
export function mosaicApse() { const H = 224, T = new Tx(H), FL = 192;
  // a gold ground in four round-headed panels between marble shafts
  ashlar(T, 0, 0, W, FL, Mb, 3.8, { seed: 221, ws: [16, 24] });
  const pal = [0, [Gd, 3.4], [E.glass, 2.4], [CP, 2.2], [Wx, 1.8], [Gd, 4.6], [E.glass, 3.4], [Vd, 1.8], [E.iron, 1.6], [CP, 3.4], [GV, 2.4], [Gd, 2.2]];
  const things = ['lily', 'bell', 'scroll', 'lamp'];
  for (let k = 0; k < 4; k++) { const px = 128 * k, w = 111, h = 190, g = new Glass(w, h); const cx = w / 2, R = roundArch(cx, 60, 52); g.pred((x, y) => R(x, y), 1);
    // border of blue with gold lilies, a inner line
    g.pred((x, y) => R(x, y) && !roundArch(cx, 60, 46)(x, y), 2); g.pred((x, y) => R(x, y) && roundArch(cx, 60, 46)(x, y) && !roundArch(cx, 60, 43)(x, y), 5);
    // the angel: halo, head, a long robe, wings spread behind, hands and an emblem
    const hy = 52 + (k % 2) * 3, wing = k % 2 ? 3 : 2; g.poly([[cx - 8, hy + 18], [cx - 46, hy - 6 + k], [cx - 42, hy + 52], [cx - 14, hy + 62]], wing); g.poly([[cx + 8, hy + 18], [cx + 46, hy - 6 + k], [cx + 42, hy + 52], [cx + 14, hy + 62]], wing);
    for (let q = 0; q < 4; q++) { g.poly([[cx - 12 - q * 8, hy + 12 + q * 12], [cx - 44, hy + 10 + q * 12], [cx - 12 - q * 8, hy + 16 + q * 12]], 8); g.poly([[cx + 12 + q * 8, hy + 12 + q * 12], [cx + 44, hy + 10 + q * 12], [cx + 12 + q * 8, hy + 16 + q * 12]], 8); }
    g.pred((x, y) => Math.hypot(x - cx, y - hy) < 17, 5); g.pred((x, y) => Math.hypot(x - cx, y - hy) < 13, 1); g.pred((x, y) => Math.hypot(x - cx, y - hy) < 9, 4); g.rect(cx - 2, hy + 8, 5, 4, 4);
    g.pred((x, y) => y < hy + 4 && y > hy - 10 && Math.hypot(x - cx, y - hy) < 9.2 && Math.hypot(x - cx, y - hy) > 6.5 && false, 8);
    g.poly([[cx - 8, hy + 12], [cx + 8, hy + 12], [cx + 14, hy + 26], [cx + 22, hy + 110], [cx - 22, hy + 110], [cx - 14, hy + 26]], 4); for (let q = 0; q < 10; q++) g.rect(cx - 4 + (q % 2) * 3, hy + 30 + q * 8, 2, 6, 8);
    g.poly([[cx + 8, hy + 28], [cx + 20, hy + 36], [cx + 20, hy + 44], [cx + 10, hy + 42]], 4); g.rect(cx + 14, hy + 38, 7, 5, 4);
    // the emblem held in the hand: a lily stalk, a bell, a scroll, a lamp
    const ex = cx + 22, ey = hy + 38; if (things[k] === 'lily') { g.rect(ex, ey - 30, 2, 34, 7); g.poly([[ex + 1, ey - 44], [ex - 6, ey - 30], [ex + 1, ey - 24], [ex + 8, ey - 30]], 4); g.poly([[ex - 1, ey - 28], [ex - 10, ey - 36], [ex - 8, ey - 26]], 4); g.poly([[ex + 3, ey - 28], [ex + 12, ey - 36], [ex + 10, ey - 26]], 4); }
    if (things[k] === 'bell') { g.rect(ex, ey - 12, 2, 12, 8); g.poly([[ex - 5, ey - 30], [ex + 7, ey - 30], [ex + 11, ey - 12], [ex - 9, ey - 12]], 11); g.rect(ex - 10, ey - 12, 22, 3, 11); g.rect(ex, ey - 9, 2, 5, 3); }
    if (things[k] === 'scroll') { g.rect(ex - 8, ey - 26, 18, 30, 4); g.rect(ex - 8, ey - 26, 18, 3, 8); g.rect(ex - 8, ey + 1, 18, 3, 8); for (let q = 0; q < 4; q++) g.rect(ex - 5, ey - 20 + q * 6, 12, 2, 8); }
    if (things[k] === 'lamp') { g.rect(ex, ey - 6, 2, 10, 8); g.poly([[ex - 5, ey - 26], [ex + 7, ey - 26], [ex + 8, ey - 6], [ex - 6, ey - 6]], 11); g.pred((x, y) => Math.hypot(x - ex - 1, y - ey + 16) < 4, 12); g.pred((x, y) => Math.hypot(x - ex - 1, y - ey + 16) < 2, 5); }
    g.rect(cx - 26, hy + 108, 52, 6, 8); tess(T, g, px + 8, 8, pal, { seed: k * 5 + 1 });
    // the marble arch round each panel and the shaft between
    ring(T, 'round', px + 64, 68, 55, 5, 68, Mb, 4.5, { seed: k + 50, n: 8 }); }
  for (let k = 0; k < 4; k++) { const px = 128 * k; shaft(T, px, 60, FL, 8, Mb, 4.2, { cap: 8, base: 8 }); }
  // a cracked patch where the tesserae have fallen and the bedding shows
  for (let y = 100; y < 130; y++) for (let x = 296; x < 330; x++) { const d = Math.hypot((x - 313) / 17, (y - 115) / 15) + (hash(x >> 2, y >> 2, 4) - 0.5) * 0.5; if (d < 0.85) T.px(x, y, at(Hl, 4 + (d > 0.65 ? -0.8 : 0) + (hash(x >> 1, y >> 1, 2) > 0.8 ? 0.4 : 0))); }
  plinth(T, FL, H, Mb, 3.6, { slab: 32 }); for (let y = FL + 8; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, 2.2 + (y % 8 === 0 ? -0.8 : 0) + (hash(x >> 4, y >> 3, 5) > 0.8 ? 0.5 : 0))); return T; }

// ---------------------------------------------------------------- 24 pew ends
export function pewEnds() { const H = 192, T = new Tx(H), FL = 170;
  // whitewashed nave wall, bright, with a plinth of dark panelling; gilt boards: Commandments, Creed, Lord's Prayer, the royal arms
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) { const hv = hash(x >> 3, y >> 3, 3); T.px(x, y, at(Mb, 5.0 + (hv > 0.9 ? 0.4 : hv < 0.08 ? -0.4 : 0) + (y > 150 ? -0.5 : 0))); }
  const board = (cx, y0, w, h, round, sd) => { for (let y = y0; y < y0 + h; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) { if (round && y < y0 + w / 2 && Math.hypot(x + 0.5 - cx, y - y0 - w / 2) > w / 2) continue; T.px(x, y, at(E.deep, 0.6)); }
    for (let y = y0; y < y0 + h; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) { if (round && y < y0 + w / 2 && Math.hypot(x + 0.5 - cx, y - y0 - w / 2) > w / 2) continue; const ed = (round && y < y0 + w / 2 && Math.hypot(x + 0.5 - cx, y - y0 - w / 2) > w / 2 - 2) || x < cx - w / 2 + 2 || x >= cx + w / 2 - 2 || y >= y0 + h - 2 || (!round && y < y0 + 2); if (ed) T.px(x, y, at(Gd, 2.4 + (x > cx || y < y0 + 3 ? 1 : 0))); }
    for (let q = 0; q < Math.floor((h - w / 2 - 6) / 5); q++) { const lw = w - 10 - ((q * 7 + sd) % 4) * 3 - (q === 0 ? 10 : 0); T.rect(cx - lw / 2, y0 + Math.round(w / 2) + 3 + q * 5, lw, 2, at(Gd, q === 0 ? 3.6 : 2.2)); } };
  board(60, 28, 52, 84, true, 1); board(124, 28, 52, 84, true, 2); board(228, 34, 74, 70, false, 3); board(332, 34, 74, 70, false, 4);
  // the royal arms board: a lozenge with a shield of lilies and a crown
  { const cx = 440, cy = 70, r = 32; T.poly([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], (x, y) => at(Gd, 2.4 + (x > cx && y < cy ? 0.8 : -0.4))); T.poly([[cx, cy - r + 3], [cx + r - 3, cy], [cx, cy + r - 3], [cx - r + 3, cy]], (x, y) => at(E.glass, 1.2 + (x > cx ? 0.3 : 0)));
    fillP(T, () => true, cx - 8, cy - 8, cx + 8, cy + 12, (x, y) => (y > cy + 6 && Math.abs(x - cx) > 8 - (y - cy - 6) * 1.2 ? 0 : at(CP, 2 + (x > cx ? 0.4 : 0)))); for (const [dx, dy] of [[-4, -3], [4, -3], [0, 4]]) { T.rect(cx + dx - 1, cy + dy - 2, 3, 5, at(Gd, 3.4)); T.rect(cx + dx - 2, cy + dy + 1, 5, 1, at(Gd, 3)); } T.rect(cx - 6, cy - 16, 13, 5, at(Gd, 3.2)); for (let i = 0; i < 4; i++) T.px(cx - 6 + i * 4, cy - 18, at(Gd, 3.8)); }
  // box pews: panelled enclosures, doors with brass number plates, some ajar
  const pw = [92, 92, 92, 80, 80, 76]; let px = 6; pw.forEach((w, k) => { const x0 = px, h = 58 + (k % 3) * 2, y0 = FL - h; px += w + 4;
    for (let y = y0; y < FL; y++) for (let x = x0; x < x0 + w; x++) { const q = (x - x0) % (w >> 1); T.px(x, y, at(Wd, 2.4 + (q < 2 ? -1 : 0) + (x === x0 + w - 1 ? 1 : 0))); }
    for (let x = x0 - 2; x < x0 + w + 2; x++) { T.px(x, y0 - 1, at(Wd, 4.8)); T.px(x, y0, at(Wd, 4)); T.px(x, y0 + 1, at(Wd, 1.6)); }
    for (let q = 0; q < 2; q++) { const dx = x0 + 5 + q * (w >> 1), dw = (w >> 1) - 8, dy = y0 + 9; for (let y = dy; y < FL - 6; y++) for (let x = dx; x < dx + dw; x++) { const e = x === dx || y === dy; T.px(x, y, at(Wd, 1.4 + (e ? -0.6 : (x === dx + dw - 1 || y === FL - 7) ? 0.8 : 0))); } for (let y = dy + 3; y < dy + 12; y++) for (let x = dx + 4; x < dx + dw - 4; x++) T.px(x, y, at(Wd, 2.2)); T.rect(dx + dw / 2 - 3, dy + 6, 7, 4, at(Bz, 5)); T.rect(dx + 2, dy + 20, 3, 3, at(Bz, 4.8)); }
    if (k === 3) { T.rect(x0 + 6, y0 + 10, 28, FL - y0 - 16, at(E.deep, 0.4)); bar(T, x0 + 6, y0 + 10, x0 + 18, FL - 6, 3, (x) => at(Wd, 2.8)); } });
  plinth(T, FL, H, St, 3.8, { slab: 32 }); for (let y = FL + 8; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 2.0 + (y % 8 === 0 ? -0.8 : 0) + (hash(x >> 4, y >> 3, 5) > 0.82 ? 0.6 : 0)));
  return T; }
