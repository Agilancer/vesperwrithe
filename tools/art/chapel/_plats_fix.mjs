// Chapel ledges, critic-B pass: redrawn kinds that replace same-position entries of parts A, C, D (see plats.mjs).
// Blue-grey painted stone (E.hall) with gilded ribs, enamel and lead-light, so they stop reading as Cloister marble.
import { mk, slab, fillR, fn, idx, hash, MB, ST, BZ, IR, WD, GD, GL, GRd, GR, BK, EA, TOPM, TOPW, eyes, rc, gl } from './_plats_kit.mjs';
const OL = MB[0], jt = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0), CH = { chain: true };
const mark = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0);
// painted blue-grey stone face, lit from the upper right; a gilded line at the lip
const paint = (lx, j, b = 4) => idx(ST, b + (lx === 0 ? -1 : lx === 15 ? 1 : 0) + (j === 0 ? 1 : 0));
const disc = (img, cx, cy, r, R, b) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d <= r + 0.3) img.px(cx + i, cy + j, idx(R, b + (d > r - 0.7 ? -1 : 0) + (i + j * -1 > 1.5 ? 1 : 0) - (i - j > 3 ? 0 : 0))); } };

export const FIX = {};

// 1. a hammer-beam angel bracket: a winged angel bust carved on the end of a hammer beam, under a cornice
FIX.lily_corbels = mk('angel_brackets', 'Hammer-beam angel brackets', 22, OL, (img, n, W, T) => {
  slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB); fillR(img, 0, W, 8, [5], ST);
  for (let x = 0; x < W; x++) img.px(x, 9, idx(GD, 3));
  const rows = [
    '....g.mmmm.g....', '....g.mmmm.g....', 'WWWW.pppppP.wwww', 'WWWWWpppppPwwwww', 'WWWWWpppppPwwwww', '.WWWWpppppPwwww.',
    '..WWWpppppPwww..', '...WWpppppPww...', '.....pppppP.....', '.....dddddd.....', '....dddddddd....' ];
  const pal = { m: MB[7], W: MB[3], w: MB[6], p: MB[5], d: MB[2] };
  T((x0) => { rows.forEach((r, j) => { for (let i = 0; i < 16; i++) { const c = r[i]; if (c === '.') continue; let col = pal[c];
      if (c === 'p') col = MB[(i > 8 ? 6 : i < 6 ? 4 : 5)]; if (c === 'W') col = MB[i < 3 ? 2 : 3]; if (c === 'g') col = idx(GD, 4); if (c === 'P') col = MB[3]; if (c === 'w') col = MB[i > 12 ? 6 : 5];
      if (c === 'm') col = MB[i > 8 ? 7 : 6]; img.px(x0 + i, 10 + j, col); } });
    // the beam end the angel is carved on, and a gilt halo behind the head
    for (const dx of [5, 6, 9, 10]) img.px(x0 + dx, 10, idx(GD, 4)); for (let i = 5; i < 11; i++) img.px(x0 + i, 18 + 0, MB[i > 8 ? 4 : 2]); });
});

// 2. an open arcade gallery: a painted frieze over ogee arches on colonnettes; the arches are open air
FIX.tracery_balcony = mk('open_arcade_gallery', 'Gallery of open ogee arches on colonnettes', 30, OL, (img, n, W, T) => {
  slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
  fn(img, 0, 8, W, 15, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5;
    if (j === 6) return idx(GD, 3); if (j === 5) return idx(ST, 2);
    const lz = Math.abs(u) + Math.abs(j - 2.5) * 1.6 < 5.2; return lz ? idx(GL, (u > 0 ? 3 : 2) - (Math.abs(u) > 3 ? 1 : 0)) : paint(lx, j, 4); });
  fn(img, 0, 15, W, 29, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5, au = Math.abs(u);
    if (lx < 3 || lx > 12) { if (j > 11) return idx(ST, lx < 3 ? 2 + (lx === 2 ? 1 : 0) : 4); return idx(ST, lx === 0 ? 3 : lx === 15 ? 5 : lx > 12 ? 5 : lx === 1 ? 4 : 3 + (lx === 2 ? 1 : 0)); }
    const arch = 3 + Math.pow(au / 4.6, 1.7) * 6; if (j >= arch) return null;
    return idx(ST, j > arch - 1.5 ? 6 : u > 0 ? 5 : 4); });
  fillR(img, 0, W, 28, [4, 2], ST);
});

// 3. a slab hung on chains, its face painted blue-grey and framed in gilded rib, set with round enamels in blue and red
FIX.tracery_panel_hung = mk('enamel_panel_hung', 'Hung panel with gilded rib and enamel roundels', 30, OL, (img, n, W, T) => {
  slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [4, 3], MB);
  fn(img, 0, 8, W, 26, (x, y, i, j) => { const lx = x % 16; if (j === 0 || j === 17) return idx(GD, 3 + (j === 0 ? 1 : 0)); return paint(lx, j, 4); });
  T((x0, role, t) => { const c = t % 2 ? GRd : GL, b = t % 2 ? 2 : 2; disc(img, x0 + 8, 17, 5, GD, 3); disc(img, x0 + 8, 17, 3.6, c, b + 1); img.px(x0 + 9, 15, c[4]); img.px(x0 + 8, 15, c[3]);
    for (const dx of [0]) for (let y = 9; y < 25; y++) if (Math.hypot(0, y - 17) > 5.5) img.px(x0 + dx, y, idx(GD, 2)); });
  fillR(img, 0, W, 26, [5, 3, 2], ST); eyes(img, W, 1, IR);
}, CH);

// 4. sedilia whose bays step down (seat heights stagger the silhouette), painted blue with gilt cusped heads
FIX.graduated_sedilia = mk('stepped_sedilia', 'Stepped sedilia, painted with gilt cusps', 32, OL, (img, n, W, T) => {
  slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
  T((x0, role, t) => { const bot = t % 2 ? 24 : 31;
    for (let y = 8; y < bot; y++) for (let i = 0; i < 16; i++) { const u = i - 7.5, hd = Math.hypot(u, y - 15), au = Math.abs(u);
      const open = au < 4.8 && (y >= 15 || hd < 5) && y < bot - 4;
      if (i === 0 || i === 15) { img.px(x0 + i, y, idx(ST, i ? 5 : 2)); continue; }
      if (y === bot - 1) { img.px(x0 + i, y, idx(ST, 2)); continue; }
      if (open) { img.px(x0 + i, y, idx(ST, u < -1 ? 1 : 2)); continue; }
      // the gilt line that follows the head
      if (au < 5.8 && ((y >= 15 && au > 4.8) || (y < 15 && Math.abs(hd - 5.7) < 0.7))) { img.px(x0 + i, y, idx(GD, 3 + (u > 0 ? 1 : 0))); continue; }
      img.px(x0 + i, y, paint(i, y - 8, 4)); }
    for (let i = 1; i < 15; i++) { img.px(x0 + i, bot - 4, idx(ST, 7)); img.px(x0 + i, bot - 3, idx(ST, 5)); img.px(x0 + i, bot - 2, idx(ST, 4)); }
    for (let i = 3; i < 13; i++) img.px(x0 + i, bot - 1, idx(ST, 2)); });
});

// 5. a shelf over a lead-light: a lancet of leaded diamond quarries in cold blue, set in a painted frame
FIX.relic_niche_shelf = mk('leadlight_niche_shelf', 'Shelf over a leaded lancet of blue quarries', 30, OL, (img, n, W, T) => {
  slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [4, 2], MB);
  fn(img, 0, 8, W, 29, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5, au = Math.abs(u);
    const open = au < 4.6 && (y >= 16 || au < 4.6 - (16 - y) * 0.55) && y < 26;
    if (!open) { const rim = au < 5.6 && (y >= 16 || au < 5.6 - (16 - y) * 0.55) && y < 27; return rim ? idx(IR, 2) : paint(lx, j, 4); }
    const dq = ((lx + y) % 4 === 0 || (lx - y + 64) % 4 === 0); if (dq) return idx(IR, 2);
    const k = hash(x >> 2, y >> 2, 11); return idx(GL, (u > 0 ? 3 : 2) - (y > 22 ? 1 : 0) + (k < 0.2 ? 1 : 0)); });
  fillR(img, 0, W, 27, [6, 4, 3], ST);
});

// 6. a gilded cable fillet: a twisted gilt rope in a hollow, a lily in relief at every tile
FIX.ballflower_course = mk('lily_cable_fillet', 'Gilded cable fillet with lilies in relief', 14, OL, (img, n, W, T) => {
  slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
  fn(img, 0, 8, W, 13, (x, y, i, j) => idx(ST, 2 + (j === 0 ? 1 : 0) - (j === 4 ? 1 : 0)));
  for (let x = 0; x < W; x++) { const ph = x % 4; img.px(x, 9, idx(GD, ph < 2 ? 3 : 2)); img.px(x, 10, idx(GD, ph === 1 ? 5 : ph === 2 ? 4 : 2)); img.px(x, 11, idx(GD, ph < 2 ? 2 : 3)); }
  T((x0) => { gl(img, x0 + 5, 7, '...a...|.b.a.c.|..bac..|.bbacc.|...a...|..ddd..', { a: idx(MB, 7), b: idx(MB, 5), c: idx(MB, 6), d: idx(GD, 4) }); });
  fillR(img, 0, W, 13, [3], ST);
});

// 7. the pew barricade: a heaped pile of boards on vertical legs braced across, no splayed spikes
FIX.pew_barricade = mk('pew_barricade', 'Toppled pews piled up on braced legs', 36, WD[0], (img, n, W, T) => {
  slab(img, n, TOPW, WD, (x, y) => (hash(x >> 2, y, 4) < 0.1 ? -1 : 0)); fillR(img, 0, W, 6, [3, 2], WD);
  fn(img, 0, 8, W, 20, (x, y, i, j) => { const lx = x % 32; if (lx < 3) return idx(WD, 2); return idx(WD, 3 + (j % 6 === 0 ? -2 : 0) + (hash(x >> 3, j, 3) < 0.2 ? -1 : 0)); });
  fillR(img, 0, W, 20, [4, 2], WD);
  for (const o of [1, 11]) for (let x = o; x < W; x += 16) for (let y = 22; y < 36; y++) for (let k = 0; k < 4; k++) img.px(x + k, y, idx(WD, 3 + (k === 3 ? 1 : k === 0 ? -1 : 0)));
  for (let x = 0; x < W; x++) for (let y = 28; y < 31; y++) img.px(x, y, idx(WD, y === 28 ? 4 : y === 29 ? 3 : 2));
  for (let x = 0; x < W; x += 16) { img.px(x + 7, 29, IR[3]); img.px(x + 8, 29, IR[4]); }
  fillR(img, 0, W, 35, [1], WD);
});

// 8. a mound held by roots: a lit mossy walking row, the earth lighter than the dark, a rounded clear underside
FIX.yew_root_bank = mk('yew_root_bank', 'Mound held by yew roots, moss on top', 32, EA[0], (img, n, W, T) => {
  const bot = (x) => 29 + Math.round(Math.sin(x * 0.55) * 1.4 + Math.sin(x * 0.17) * 1.2);
  fn(img, 0, 0, W, 32, (x, y, i, j) => { if (y > bot(x)) return null;
    if (j < 2) return idx(GR, j === 0 ? 5 : 4 - (hash(x >> 1, 1, 2) < 0.3 ? 1 : 0));
    if (j < 4) return idx(GR, 3 - (j === 3 ? 1 : 0) + (hash(x >> 2, j, 6) < 0.25 ? 1 : 0));
    if (y >= bot(x) - 1) return idx(EA, 1);
    return idx(EA, 3 + (hash(x >> 2, y >> 2, 9) < 0.3 ? 1 : 0) - (j > 20 ? 1 : 0)); });
  for (let x0 = 4; x0 < W; x0 += 12) { const dir = ((x0 / 12) | 0) % 2 ? -1 : 1; for (let k = 0; k < 24; k++) { const x = x0 + Math.round(Math.sin(k * 0.35) * 3 * dir) + Math.floor(k / 8) * dir, y = 4 + k;
      if (y >= bot(x) - 1) break; for (let t = 0; t < 3; t++) img.px(x + t, y, idx(BK, 4 - (t === 0 ? 2 : 0) - (k > 17 ? 1 : 0))); } }
  for (let x = 0; x < W; x++) if (hash(x >> 1, 3, 8) < 0.2 && bot(x) > 30) img.px(x, bot(x) + 1, idx(BK, 3));
});
