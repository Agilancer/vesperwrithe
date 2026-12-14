// The Laboratory's ledges, part A (10 standing: benches, shelves, grating, hood and flue):
//  copper_bench | bench_bottle_rack | jar_shelf | iron_grating_walk | glass_slab_brackets | furnace_hood_lip | flue_ledge | pipe_run_collars | copper_gutter | crucible_rack
import { mk, slab, fillR, rc, idx, hash, rng, WD, BZ, IR, HL, ST, VG, DP, EA, CU, SL, GN, IC, GV, GB, BN, DT, RG, GM, eyes, bolt, ball, cylH, cylV, jar, bottle } from './_plats_kit.mjs';
const OL = EA[0];
const leg = (img, x0, y0, y1, R = WD, b = 3) => cylV(img, x0, y0, 4, y1 - y0, R, b);
export function partA() {
  const K = [];
  // 1. a bench topped with a riveted copper sheet, an oak apron under it, plain turned legs at the ends and a stretcher
  K.push(mk('copper_bench', 'Copper-topped oak bench', 26, OL, (img, n, W, T) => {
    slab(img, n, [3.2, 2.6, 2, 1.2], CU, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0)); for (let x = 0; x < W; x++) if (x % 16 > 4 && x % 16 < 12) img.px(x, 0, idx(CU, 4));
    T((x0, role, t) => { bolt(img, x0 + 2, 1, CU, 4.2); bolt(img, x0 + 8, 1, CU, 4.2); bolt(img, x0 + 13, 1, CU, 4.2); if (t % 2) { img.px(x0 + 7, 4, VG[1]); img.px(x0 + 7, 5, VG[1]); img.px(x0 + 8, 5, VG[0]); } }); // verdigris under a rivet
    fillR(img, 0, W, 4, [4, 3.4, 3, 3, 3, 2.4, 1.4], WD);
    T((x0, role) => { if (role === 'w' || role === 's') leg(img, x0 + 1, 11, 26); if (role === 'e' || role === 's') leg(img, x0 + 11, 11, 26); if (role === 'c') leg(img, x0 + 6, 11, 26); });
    fillR(img, 0, W, 20, [1], WD); for (let x = 3; x < W - 3; x++) img.px(x, 20, x % 16 < 9 ? WD[2] : WD[1]);
  }));
  // 2. an oak bench over a bottle rack: bottles lie in the pigeonholes, only their bases showing, green, amber and teal glass
  K.push(mk('bench_bottle_rack', 'Oak bench over a bottle rack', 28, OL, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3, 1.6], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0)); rc(img, 0, 4, W, 22, WD[0]);
    for (const y of [4, 13, 22]) fillR(img, 0, W, y, [3.4, 2.6, 1.6], WD);
    T((x0, role, t) => { for (const [dx, dy] of [[4, 8], [12, 8], [4, 17], [12, 17]]) { const h = hash(t * 5 + dx, dy, 8), pal = h < 0.45 ? [GN, 2.6] : h < 0.8 ? [SL, 1.4] : [IC, 2.4]; ball(img, x0 + dx - 1, dy, 3, (l, d) => (d > 0.78 ? idx(pal[0], pal[1] - 1.4 + (l > 0.2 ? 0.8 : 0)) : d < 0.35 ? idx(pal[0], pal[1] - 1) : idx(pal[0], pal[1] + (l > 0.3 ? 1 : l < -0.4 ? -0.6 : 0)))); }
      for (let y = 4; y < 26; y++) { img.px(x0 + 8, y, WD[1]); if (y > 4 && y < 22) img.px(x0 + 7, y, WD[3] - 0); img.px(x0 + 7, y, WD[2]); img.px(x0 + 8, y, WD[1]); }
      if (role === 'w' || role === 's') rc(img, x0, 4, 3, 24, (i) => idx(WD, 3 - i * 0.5)); if (role === 'e' || role === 's') rc(img, x0 + 13, 4, 3, 24, (i) => idx(WD, 3 + i * 0.5)); });
  }));
  // 3. a shelf of specimen jars: a dark oak plank on top, the jars standing on a lower board, uprights at the ends
  K.push(mk('jar_shelf', 'Shelf plank over specimen jars', 28, OL, (img, n, W, T) => {
    slab(img, n, [4.2, 3.8, 2.6, 1.2], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0)); rc(img, 0, 4, W, 20, WD[0]);
    T((x0, role, t) => { const r = rng(t * 13 + n * 3 + 1); for (let k = 0; k < 2; k++) { const h = r(), pal = h < 0.4 ? [SL, 1.6] : h < 0.75 ? [GN, 2.2] : h < 0.92 ? [IC, 2.2] : [GV, 2.4], w = 5 + (r() < 0.5 ? 1 : 0), hh = 12 + Math.floor(r() * 4); jar(img, x0 + 2 + k * 8, 21, w, hh, pal[0], pal[1], 0.5 + r() * 0.35); } });
    fillR(img, 0, W, 22, [3.4, 2.6, 1.4], WD); T((x0, role) => { if (role === 'w' || role === 's') rc(img, x0, 4, 2, 22, (i) => WD[2 + i]); if (role === 'e' || role === 's') rc(img, x0 + 14, 4, 2, 22, (i) => WD[3 + i]); });
  }));
  // 4. an iron grating walk: flat bars on edge in a frame, the dark showing through
  K.push(mk('iron_grating_walk', 'Iron grating walk', 9, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 3.4, 2], IR); fillR(img, 0, W, 7, [2.6, 0.8], IR);
    for (let x = 0; x < W; x++) if (x % 4 < 2) for (let y = 3; y < 7; y++) img.px(x, y, idx(IR, x % 4 === 1 ? 3.2 : 2.2));
    T((x0) => { bolt(img, x0 + 6, 1, IR, 3.6); });
  }));
  // 5. a slab of thick bottle-green glass on brass brackets bolted to the wall: the walking row is the pale edge of the glass
  K.push(mk('glass_slab_brackets', 'Glass slab on brass brackets', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [2.6, 1.6, 1.4, 1.4, 1.2, 0.8], VG); for (let x = 0; x < W; x++) { img.px(x, 1, idx(VG, x % 11 < 5 ? 2 : 1.6)); if (x % 16 > 3 && x % 16 < 10) img.px(x, 3, VG[2]); }
    T((x0) => { rc(img, x0 + 3, 6, 3, 14, (i, j) => idx(BZ, i === 0 ? 3 : i === 2 ? 5 : 4)); rc(img, x0 + 3, 6, 6, 2, (i, j) => idx(BZ, j === 0 ? 6 : 4)); for (let j = 0; j < 8; j++) img.px(x0 + 6 + (j >> 1), 8 + j, idx(BZ, 3 + (j % 2))); bolt(img, x0 + 3, 16, BZ, 5); bolt(img, x0 + 3, 11, BZ, 5); });
  }));
  // 6. the hood lip of a furnace: a sooted stone cornice, black brick under it banded with riveted iron
  K.push(mk('furnace_hood_lip', 'Furnace hood lip, sooted brick', 26, OL, (img, n, W, T) => {
    slab(img, n, [3.6, 3, 2.2, 1.2], HL, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 4; y < 26; y++) for (let x = 0; x < W; x++) { const course = ((y - 4) / 7) | 0, off = (course % 2) * 8, jx = (x + off) % 16 === 0, jy = (y - 4) % 7 === 0; img.px(x, y, jx || jy ? EA[0] : idx(EA, 2 - (y > 20 ? 1 : 0) + hash((x + off) >> 4, course, 4) * 1.2 - (y < 7 ? 0 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 12, IR[3]); img.px(x, 13, IR[2]); img.px(x, 14, IR[1]); img.px(x, 11, IR[4]); }
    T((x0, role, t) => { bolt(img, x0 + 4, 12, IR, 4); bolt(img, x0 + 11, 12, IR, 4); if (t % 2) { for (let j = 15; j < 25; j++) img.px(x0 + 8, j, DP[0]); } });
  }));
  // 7. a flue ledge: a stone ledge over sooted brick, a small iron-framed flue mouth in each tile, its soot rising black above
  K.push(mk('flue_ledge', 'Ledge over sooted brick with flue mouths', 24, OL, (img, n, W, T) => {
    slab(img, n, [3.2, 2.8, 2, 1], ST, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 4; y < 24; y++) for (let x = 0; x < W; x++) { const course = ((y - 4) / 5) | 0, off = (course % 2) * 8, jx = (x + off) % 16 === 0, jy = (y - 4) % 5 === 0; img.px(x, y, jx || jy ? DP[0] : idx(EA, 1.6 + hash((x + off) >> 4, course, 3))); }
    T((x0) => { for (let y = 4; y < 18; y++) { const w = y < 8 ? 4 : y < 12 ? 5 : 6; for (let i = 0; i < w; i++) img.px(x0 + 8 - (w >> 1) + i, y, idx(DP, y < 10 ? 0 : 1)); } // soot rising
      rc(img, x0 + 4, 14, 8, 8, IR[2]); rc(img, x0 + 5, 15, 6, 6, DP[0]); for (let i = 0; i < 6; i += 2) { rc(img, x0 + 5 + i, 15, 1, 6, IR[3]); } rc(img, x0 + 4, 14, 8, 1, IR[4]); rc(img, x0 + 11, 14, 1, 8, IR[4]); });
  }));
  // 8. a pipe run: a fat iron pipe lying along the wall, bronze collars with bolts at every tile, a bracket under each collar
  K.push(mk('pipe_run_collars', 'Pipe run with bronze collars', 17, OL, (img, n, W, T) => {
    cylH(img, 0, W, 0, 12, IR, 2.6, false);
    for (let x = 0; x < W; x++) { img.px(x, 0, idx(IR, 4.6)); }
    T((x0, role, t) => { rc(img, x0 + 5, 0, 5, 12, (i, j) => idx(BZ, (j < 2 ? 5.4 : j < 5 ? 4 : j < 9 ? 3 : 1.6) + (i === 4 ? 0.6 : i === 0 ? -0.6 : 0))); bolt(img, x0 + 6, 3, BZ, 6); bolt(img, x0 + 6, 8, BZ, 4);
      rc(img, x0 + 6, 12, 3, 5, (i) => idx(IR, 2 + i)); rc(img, x0 + 4, 16, 7, 1, IR[1]); if (t % 3 === 1) { for (let j = 12; j < 17; j++) img.px(x0 + 10, j, VG[1]); img.px(x0 + 10, 17, VG[0]); } });
  }));
  // 9. a copper gutter: a rolled lip, a riveted plate front gone green at the seams, iron straps hooked over it
  K.push(mk('copper_gutter', 'Copper gutter with iron straps', 15, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [3, 2.6, 2], CU); rc(img, 0, 3, W, 9, (i, j) => idx(CU, 2 - (j > 5 ? 0.6 : 0) + (j === 0 ? 0.6 : 0)));
    for (let x = 0; x < W; x++) { img.px(x, 12, CU[0]); img.px(x, 13, EA[0]); }
    T((x0, role, t) => { for (let j = 3; j < 12; j++) { img.px(x0 + 13, j, idx(CU, j % 4 === 0 ? 3 : 1)); } for (let j = 3; j < 3 + 4 + (t % 3) * 2; j++) { img.px(x0 + 3, j, VG[1]); img.px(x0 + 4, j, VG[0]); } img.px(x0 + 3, 3 + 4 + (t % 3) * 2, VG[2]);
      rc(img, x0 + 7, 0, 3, 15, (i, j) => idx(IR, j < 1 ? 4.6 : i === 0 ? 2 : i === 2 ? 4 : 3)); bolt(img, x0 + 7, 7, IR, 4.2); });
  }));
  // 10. a rack of crucibles: an oak plank pierced for them, the clay pots hanging from their rims, sooted at the belly
  K.push(mk('crucible_rack', 'Plank rack of hanging crucibles', 24, OL, (img, n, W, T) => {
    slab(img, n, [4, 3.4, 2.4, 1.2], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0));
    T((x0, role, t) => { for (let k = 0; k < 2; k++) { const cx = x0 + 3 + k * 8; rc(img, cx - 1, 4, 7, 2, (i, j) => idx(DT, j === 0 ? 4.4 : 2.6 + (i > 4 ? 0.8 : 0))); rc(img, cx, 4, 5, 1, DP[0]);
      for (let j = 0; j < 11; j++) { const w = 5 - Math.floor(j * 0.22), ox = (5 - w) >> 1; for (let i = 0; i < w; i++) img.px(cx + ox + i, 6 + j, idx(DT, 2.8 + (i >= w - 1 ? 0.9 : i === 0 ? -0.8 : 0) - (j > 6 ? 0.8 : 0) - (j > 9 ? 0.6 : 0) + (hash(t * 5 + k, j, 4) < 0.1 ? 0.5 : 0))); } } });
    T((x0, role) => { if (role === 'w' || role === 's') rc(img, x0, 3, 2, 21, (i) => WD[2 + i]); if (role === 'e' || role === 's') rc(img, x0 + 14, 3, 2, 21, (i) => WD[3 + i]); });
  }));
  return K;
}
