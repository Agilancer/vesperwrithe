// The Cloister's ledges, part B: ten of weathered stone and masonry (buttress, springer, downspouts, moulding courses, niches, basin, bench, wisteria trunk, fern rock).
import { mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, MB, BZ, VG, GR, LF, WD, BK, HL, ST, CPT, GLD, TOPM, rnd, ashlar, bellG } from './_plats_kit.mjs';
const OL = MB[0], SC = HP.scarf;

export function partB() {
  const kinds = [];
  // 11. a staged buttress: weathered set-offs (a lit slope, a shaded drip) between stretches of ashlar, rain-stained below each
  kinds.push(mk('buttress_stages', 'Buttress stages with weatherings', 36, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt);
    const stage = (y0, y1) => { ashlar(img, 0, y0, W, y1, MB, 4, { ch: 8, cw: 16 }); };
    fillR(img, 0, W, 6, [6, 5, 3, 1], MB); stage(10, 18);
    fillR(img, 0, W, 18, [7, 6, 4, 2, 1], MB); stage(23, 30);
    fillR(img, 0, W, 30, [6, 5, 3, 1], MB); fillR(img, 0, W, 34, [3, 2], MB);
    for (let k = 0; k < Math.max(2, W / 12); k++) { const x = Math.floor(hash(k, 1, 31) * (W - 3)), y = 11 + (k % 2) * 13, L = 5 + Math.floor(hash(k, 2, 31) * 3); for (let j = 0; j < L; j++) { img.px(x, y + j, MB[2]); img.px(x + 1, y + j, MB[3]); } }
  }));

  // 12. the springers of a vault: a slab and, under it, a fan of voussoir joints narrowing into a curved haunch
  kinds.push(mk('springer_fan', 'Springing stones of an arch', 30, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    T((x0, role) => { for (let y = 7; y < 29; y++) { const t = (y - 7) / 21, hw = 8 - Math.round(3.6 * Math.sqrt(t)); for (let x = 8 - hw; x < 8 + hw; x++) { const a = (x - 8 + 0.5) / (hw + 0.5); img.px(x0 + x, y, idx(MB, a > 0.4 ? 6 : a > -0.3 ? 5 : 3)); }
        for (const f of [-0.62, 0, 0.62]) { const jx = Math.round(8 + f * hw); if (y > 7 && y < 28) img.px(x0 + jx, y, MB[2]); } }
      for (let x = 4; x < 12; x++) { img.px(x0 + x, 27, MB[6]); img.px(x0 + x, 28, MB[3]); } });
    for (let x = 0; x < W; x++) if (!img.a(x, 10)) { img.px(x, 7, MB[3]); img.px(x, 8, MB[2]); }
  }));

  // 13. a gutter and its downpipes: a lead-lined lip, hopper heads with the bell cast on them, verdigris pipes clipped to the wall, a stain beneath
  kinds.push(mk('hopper_downspout', 'Gutter, hoppers and downpipes', 32, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 4, 2], MB);
    for (let y = 9; y < 31; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, y > 24 ? 4 : 5));
    T((x0, role) => {
      for (let y = 9; y < 15; y++) { const w = 3 + (y - 9); for (let x = 8 - w; x < 8 + w; x++) img.px(x0 + x, y, idx(VG, y === 9 ? 2 : x >= 8 + w - 2 ? 2 : x < 8 - w + 2 ? 0 : 1)); }
      for (let y = 15; y < 31; y++) for (let x = 6; x < 10; x++) img.px(x0 + x, y, idx(VG, x === 9 ? 2 : x === 6 ? 0 : 1));
      for (const y of [18, 25]) for (let x = 5; x < 11; x++) img.px(x0 + x, y, BZ[x === 10 ? 4 : 2]);
      img.px(x0 + 7, 11, BZ[4]); img.px(x0 + 8, 11, BZ[4]); img.px(x0 + 7, 12, BZ[3]); img.px(x0 + 8, 12, BZ[3]);
      for (let y = 16; y < 30; y++) { img.px(x0 + 11 + (y > 22 ? 1 : 0), y, MB[2]); img.px(x0 + 4 - (y > 24 ? 1 : 0), y, MB[2]); if (y % 3) img.px(x0 + 12 + (y > 22 ? 1 : 0), y, MB[3]); } });
  }));

  // 14. a course of ballflower: a ball in a three-petalled cup, every 8 px, in a hollow moulding
  kinds.push(mk('ballflower_course', 'Ballflower course', 16, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 2, 1, 1, 1, 2, 3, 6, 5], MB);
    for (let k = 0; k < W / 8; k++) { const cx = k * 8 + 4;
      for (let y = 8; y < 15; y++) for (let x = cx - 3; x < cx + 3; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 11); if (d < 3.2) img.px(x, y, d > 2.4 ? MB[4] : MB[x < cx ? 5 : 7]); }
      for (const [dx, dy] of [[-3, -3], [2, -3], [-3, 2], [2, 2]]) img.px(cx + dx, 11 + dy, MB[5]);
      for (const [dx] of [[-3], [2]]) { img.px(cx + dx, 11, MB[6]); img.px(cx + dx, 12, MB[3]); }
      img.px(cx, 8, MB[7]); img.px(cx + 1, 8, MB[6]); }
  }));

  // 15. a band of dogtooth: four-petalled pyramids set tip to tip in a square band, bound top and foot
  kinds.push(mk('dogtooth_band', 'Dogtooth band', 14, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    for (let y = 8; y < 13; y++) for (let x = 0; x < W; x++) { const lx = x % 8, u = Math.abs(lx - 3.5), v = Math.abs(y - 10), d = u + v * 1.6; let t = d < 4.8 ? (lx < 4 ? (y < 10 ? 5 : 3) : (y < 10 ? 7 : 5)) : 2; if (d < 1.2) t = 6; img.px(x, y, idx(MB, t)); }
    fillR(img, 0, W, 13, [4], MB);
  }));

  // 16. a shelf of votive niches: arched recesses in the marble, each holding a small oil lamp with its flame
  kinds.push(mk('votive_niches', 'Votive niches with lamps', 28, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    for (let y = 8; y < 27; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, (x % 16 === 0) ? 3 : (x % 16 === 15) ? 6 : 4));
    T((x0) => { for (let y = 10; y < 25; y++) for (let x = 3; x < 13; x++) { const top = 10 + Math.abs(x - 7.5) * 0.9; if (y >= top) img.px(x0 + x, y, idx(MB, x < 5 ? 1 : x > 10 ? 2 : 1)); }
      for (let x = 3; x < 13; x++) img.px(x0 + x, 24, MB[6]);
      rc(img, x0 + 6, 21, 5, 2, (i, j) => BZ[j === 0 ? 4 : 2]); img.px(x0 + 11, 21, BZ[3]);
      img.px(x0 + 8, 19, E.wax[1]); img.px(x0 + 8, 20, E.wax[2]);
      rc(img, x0 + 8, 16, 2, 3, (i, j) => E.flame[j === 0 ? 3 : j === 1 ? 3 : 2]); img.px(x0 + 8, 15, E.flame[3]); });
    fillR(img, 0, W, 27, [5, 3], MB);
  }));

  // 17. a fountain basin seen from the side: a rolled lip, gadroons (fluted lobes) curving in below, a green tidemark
  kinds.push(mk('basin_gadroons', 'Basin rim with gadroons', 24, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [7, 5, 3, 1], MB);
    for (let x = 0; x < W; x++) { const lx = x % 8, u = (lx - 3.5) / 4, bot = 22 - Math.round(2.2 * u * u * 3 ) + 1; for (let y = 10; y < bot; y++) { const c = lx === 0 ? 2 : lx < 3 ? 4 : lx < 6 ? 6 : lx === 7 ? 3 : 5; img.px(x, y, idx(MB, c - (y > 18 ? 1 : 0))); } }
    for (let x = 0; x < W; x++) if (x % 5 < 3) img.px(x, 10, GR[2]);
  }));

  // 18. a scroll-ended marble bench: seat, apron, a leg that ends in a spiral and a claw foot
  kinds.push(mk('bench_scrolled', 'Scroll-ended bench', 28, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 4, 3, 2], MB);
    for (let y = 10; y < 14; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, y === 10 ? 6 : 4));
    const leg = (x0) => { gl(img, x0, 10, ['.AAAAAAA.', 'AaabbbbbC', 'AabBBBbbC', '.AbBdBbC.', '..AbbbC..', '..AbbCC..', '..AbCC...', '..AbbC...', '..AbbC...', '.AAbbCC..', 'AAbbbbCC.', 'AaAbbbCCC'].join('|'), { A: MB[3], a: MB[7], b: MB[6], B: MB[5], C: MB[3], d: MB[1] }); };
    T((x0, role) => { if (role === 'w' || role === 's') leg(x0 + 1); if (role === 'e' || role === 's') leg(x0 + 6); if (role === 'm' || role === 'c') for (let x = 4; x < 12; x++) { img.px(x0 + x, 14, MB[3]); img.px(x0 + x, 15, MB[2]); } });
  }));

  // 19. a wisteria trunk: a gnarled old stem running along the wall, bark in ridges, racemes hanging under it
  kinds.push(mk('wisteria_trunk', 'Wisteria trunk with racemes', 28, E.bark[0], (img, n, W, T) => {
    for (let y = 0; y < 10; y++) for (let x = 0; x < W; x++) { const tw = Math.round(1.6 * Math.sin(x * 0.28 + 1)); const yy = y - tw; let t = yy < 1 ? 4 : yy < 3 ? 3 : yy < 6 ? 2 : yy < 8 ? 1 : 0; if (y === 0) t = 3; if (yy >= 0 && yy < 10 && (x + y * 3) % 11 === 0 && y > 1) t = Math.max(0, t - 1); img.px(x, y, idx(E.wood, t + 0)); }
    for (let x = 0; x < W; x++) { const tw = Math.round(1.6 * Math.sin(x * 0.28 + 1)); for (let y = 0; y < 10; y++) { const yy = y - tw; if (y > 0 && yy >= 10) img.px(x, y, 0); } }
    for (let x = 0; x < W; x++) { const tw = Math.round(1.6 * Math.sin(x * 0.28 + 1)); const bot = 10 + tw; for (let y = 10; y <= bot; y++) img.px(x, y, idx(E.wood, y === bot ? 0 : 1)); }
    T((x0, role) => { const px = x0 + 7; for (let y = 11; y < 28; y++) for (let x = px - 2; x < px + 2; x++) { if (hash(x0, 5, 3) < 2) img.px(x, y, idx(E.wood, 1)); }
      for (let y = 11; y < 28; y++) { img.px(px - 2, y, E.wood[0]); img.px(px - 1, y, E.wood[2]); img.px(px, y, E.wood[3]); img.px(px + 1, y, E.wood[2]); img.px(px + 2, y, E.wood[1]); }
      for (let y = 10; y < 14; y++) for (let x = px - 4; x < px + 5; x++) if ((x - px) * (x - px) / 20 + (y - 10) / 3 < 1.2) img.px(x, y, idx(E.wood, 2 + (x > px ? 1 : 0))); });
    for (let k = 0; k < W / 16 + 1; k++) for (const [dx, len, w] of [[1, 15, 5], [10, 11, 4]]) { const x = k * 16 + dx + 1; if (x + w >= W) continue; for (let j = 0; j < len; j++) { const ww = Math.max(2, Math.round(w * (1 - j / (len + 2)))); for (let i = 0; i < ww; i++) { const xx = x + i - (ww >> 1) + 1; if (img.a(xx, 12 + j) && j < 2) continue; img.px(xx, 12 + j, SC[i >= ww - 2 && ww > 3 ? 4 : (i + (j >> 1)) % 4 === 3 ? 1 : i === 0 ? 2 : 3]); } } }
  }));

  // 20. a shelf of rock out of the wall, the underside mossed and hung with ferns
  kinds.push(mk('fern_rock', 'Rock shelf hung with ferns', 30, ST[0], (img, n, W, T) => {
    slab(img, n, [6, 5, 5, 4, 4, 3], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0));
    for (let x = 0; x < W; x++) { const bot = 9 + Math.round(3 * Math.sin(x * 0.4) + 2 * Math.sin(x * 0.9 + 2)); for (let y = 6; y <= bot; y++) { let t = y < 7 ? 6 : y > bot - 2 ? 4 : 5 - (y > bot - 4 ? 1 : 0); if ((x + y * 2) % 13 === 0) t -= 1; img.px(x, y, idx(ST, t)); } }
    for (let x = 0; x < W; x++) { const bot = 9 + Math.round(3 * Math.sin(x * 0.4) + 2 * Math.sin(x * 0.9 + 2)); if (hash(x >> 2, 3, 4) < 0.55) { img.px(x, bot, GR[2]); img.px(x, bot - 1, GR[3]); } }
    for (let k = 0; k < W / 16; k++) for (const [dx, L, lean] of [[3, 14, -1], [9, 18, 1], [13, 9, 1]]) { const x0 = k * 16 + dx, y0 = 12;
      for (let j = 0; j < L; j++) { const x = x0 + Math.round(lean * 1.4 * Math.sin(j * 0.22)) + (lean > 0 ? j >> 3 : -(j >> 3)); img.px(x, y0 + j, idx(GR, j === L - 1 ? 5 : j > L - 4 ? 2 : 3));
        if (j % 3 === 1 && j < L - 2) { const w = Math.max(1, 3 - Math.floor(j / 6)); for (let s = 1; s <= w; s++) { img.px(x - s, y0 + j + (s > 1 ? 1 : 0), idx(GR, 3)); img.px(x + s, y0 + j + (s > 1 ? 1 : 0), idx(GR, j % 6 === 1 ? 5 : 4)); } } } }
  }));
  return kinds;
}
