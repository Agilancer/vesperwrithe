// The Laboratory's ledges, part C (10 standing: rock, stone and metal): obsidian_outcrop | crystal_pocket_ledge | corbel_verdigris | glass_end_catwalk | wall_bracket_desk | cauldron_rim | copper_tank_lid | alembic_row | tile_counter | mortar_block
import { mk, slab, fillR, rc, idx, hash, rng, E, WD, BZ, IR, HL, ST, VG, DP, EA, CU, SL, GN, IC, GV, BN, DT, RG, GM, bolt, ball, cylH, cylV } from './_plats_kit.mjs';
const OL = EA[0];
const dline = (img, x0, y0, x1, y1, f) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) img.px(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), f(i / n)); };
const mask = (img, x0, y0, w, h, m, f) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m(x, y)) img.px(x0 + x, y0 + y, f(x, y)); };
export function partC() {
  const K = [];
  // 21. an outcrop of obsidian: a dark glassy lip, the face broken into curved facets with a lit arris, a ragged underside, one hair of green in a fissure
  K.push(mk('obsidian_outcrop', 'Obsidian outcrop shelf, faceted', 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const dep = 19 + Math.round(2.4 * Math.sin((x / 16) * 6.2832 + 0.6)); for (let y = 0; y < Math.min(26, dep + 2); y++) { let t = 2.6 - (y > 14 ? (y - 14) * 0.18 : 0); if (y === 0) t = 3.6; else if (y < 3) t = 2.8; const f = Math.floor((x + y * 0.6) / 8) + Math.floor((y - x * 0.4) / 9); t += (hash(f, 3, 7) - 0.5) * 1.6; img.px(x, y, idx(DP, t)); } }
    T((x0, role, t) => { dline(img, x0 + 2, 4, x0 + 9, 14, () => DP[0]); dline(img, x0 + 3, 4, x0 + 10, 14, () => DP[4]); dline(img, x0 + 13, 9, x0 + 15, 17, () => DP[0]); dline(img, x0 + 12, 9, x0 + 14, 17, () => DP[4]); if (t % 3 === 1) { dline(img, x0 + 6, 8, x0 + 5, 14, () => VG[1]); img.px(x0 + 5, 12, VG[2]); } });
  }));
  // 22. a rough stone ledge with a geode pocket opened in its face: a dark hollow, a drift of pale crystals pointing up inside it
  K.push(mk('crystal_pocket_ledge', 'Rock ledge with a pocket of crystals', 24, OL, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.4, 1.6], ST, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 4; y < 24; y++) for (let x = 0; x < W; x++) { const f = Math.floor((x + y * 0.4) / 7) + Math.floor(y / 6); img.px(x, y, idx(ST, 2 + (hash(f, 5, 9) - 0.5) * 1.4 - (y > 19 ? 0.8 : 0))); }
    T((x0, role, t) => { const pal = t % 3 === 2 ? [GV, 3] : [IC, 3.6]; mask(img, x0 + 2, 8, 12, 12, (x, y) => Math.hypot((x - 5.5) / 6, (y - 7) / 5.6) < 1, (x, y) => (Math.hypot((x - 5.5) / 6, (y - 7) / 5.6) > 0.82 ? ST[0] : DP[0]));
      for (const [cx, hh, w] of [[4, 6, 2], [6, 8, 2], [8, 5, 2], [10, 4, 1], [3, 3, 1]]) for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { const yy = 18 - j, xx = x0 + 2 + cx + i - (j > hh - 3 ? 0 : 0); if (j > hh - 2 && i === 1) continue; img.px(xx, yy, idx(pal[0], pal[1] + (i === w - 1 ? 1.2 : -0.4) + (j > hh - 3 ? 0.8 : 0) - (j < 2 ? 1 : 0))); } });
  }));
  // 23. stepped stone corbels: three courses drawn in each tile, verdigris running down from a bronze stud on the top course
  K.push(mk('corbel_verdigris', 'Stepped stone corbels, verdigris runs', 20, OL, (img, n, W, T) => {
    slab(img, n, [3.8, 3.4, 2.8, 2.2, 1.6], HL, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    T((x0, role, t) => { for (const [a, b, y0, y1] of [[0, 16, 5, 10], [1, 15, 10, 15], [3, 13, 15, 20]]) for (let y = y0; y < y1; y++) for (let x = a; x < b; x++) img.px(x0 + x, y, idx(HL, (y === y0 ? 3.4 : y === y1 - 1 ? 1 : 2.4) + (x >= b - 2 ? 0.8 : x < a + 1 ? -0.6 : 0) + (hash(t, y, x) < 0.06 ? -0.4 : 0)));
      rc(img, x0 + 6, 6, 4, 3, (i, j) => idx(BZ, j === 0 ? 5 : i === 3 ? 4.4 : 3)); img.px(x0 + 7, 7, BZ[1]); for (let j = 9; j < 15 + (t % 3); j++) { img.px(x0 + 7, j, VG[1]); if (j < 14) img.px(x0 + 8, j, VG[0]); } img.px(x0 + 7, 15 + (t % 3), VG[2]); });
  }));
  // 24. a catwalk of glass: a bronze frame with round bottle-end lenses of green and amber glass bolted into it, light through each
  K.push(mk('glass_end_catwalk', 'Bronze catwalk set with bottle-end glass', 15, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [3.6, 3.2, 2.6], BZ); fillR(img, 0, W, 12, [2.6, 1.6, 0.8], BZ);
    for (let y = 3; y < 12; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(BZ, 1.4 + (y === 3 ? 0.6 : 0)));
    T((x0, role, t) => { const pal = t % 3 === 1 ? [SL, 1.2] : [GN, 2.4]; ball(img, x0 + 7, 7, 4, (l, d) => (d > 0.8 ? idx(pal[0], pal[1] - 1.4 + (l > 0.2 ? 1 : 0)) : d < 0.3 ? idx(pal[0], pal[1] - 1) : idx(pal[0], pal[1] + (l > 0.3 ? 1 : l < -0.4 ? -0.6 : 0)))); img.px(x0 + 9, 5, idx(pal[0], pal[1] + 2)); bolt(img, x0 + 14, 5, BZ, 4.4); });
  }));
  // 25. a desk plank on iron knee brackets: a drawer-front apron under the top, brass pulls, a pigeonhole shelf low under it
  K.push(mk('wall_bracket_desk', 'Desk plank on iron knee brackets', 26, OL, (img, n, W, T) => {
    slab(img, n, [4.2, 3.8, 3, 1.6], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0));
    fillR(img, 0, W, 4, [3, 2.8, 2.6, 2.6, 2.4, 2.4, 1.8, 1], WD);
    T((x0, role, t) => { rc(img, x0 + 2, 5, 12, 6, (i, j) => idx(WD, j === 0 ? 1.4 : j === 5 ? 1 : i === 0 ? 2 : i === 11 ? 4 : 3.2)); rc(img, x0 + 6, 7, 4, 1, BZ[4]); img.px(x0 + 5, 7, BZ[2]); img.px(x0 + 10, 7, BZ[2]); });
    T((x0, role) => { const knee = (ax, dir) => { dline(img, ax, 12, ax, 25, () => IR[3]); dline(img, ax + dir, 12, ax + dir, 25, () => IR[2]); for (let j = 0; j < 11; j++) { img.px(ax + dir * (1 + j), 13 + j, IR[2]); img.px(ax + dir * (2 + j), 13 + j, IR[3]); } bolt(img, ax - 1 + (dir > 0 ? 0 : 1), 13, IR, 4.4); };
      if (role === 'w' || role === 's') knee(x0 + 2, 1); if (role === 'e' || role === 's') knee(x0 + 13, -1); if (role === 'c') knee(x0 + 4, 1); });
  }));
  // 26. the rim of a great iron cauldron: a rolled lip, riveted staves, the belly sooted black below, stubby feet at the ends
  K.push(mk('cauldron_rim', 'Rim and belly of an iron cauldron', 30, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.4, 4, 3.4, 2.4], IR); for (let y = 4; y < 26; y++) for (let x = 0; x < W; x++) { const q = (y - 4) / 22, bulge = x % 16 > 12 ? 0.6 : 0; img.px(x, y, idx(IR, 3 - q * 3.2 + bulge)); }
    for (let x = 0; x < W; x++) { img.px(x, 4, IR[1]); img.px(x, 5, IR[4]); }
    T((x0, role, t) => { for (const y of [8, 15]) { bolt(img, x0 + 1, y, IR, 4.2); bolt(img, x0 + 9, y, IR, 4.2); } for (let y = 6; y < 24; y++) { img.px(x0 + 14, y, IR[1]); img.px(x0 + 15, y, IR[3]); } for (let k = 0; k < 4; k++) { const sx = x0 + 3 + ((k * 4 + t * 3) % 9), len = 4 + k * 3; for (let j = 0; j < len; j++) img.px(sx, 16 + j, DP[0]); } // soot streaks up the belly
      if (role === 'w' || role === 's') rc(img, x0 + 1, 26, 5, 4, (i, j) => idx(IR, j === 0 ? 3 : i === 4 ? 3 : 1.4)); if (role === 'e' || role === 's') rc(img, x0 + 10, 26, 5, 4, (i, j) => idx(IR, j === 0 ? 3 : i === 4 ? 3 : 1.4)); });
  }));
  // 27. the lid of a copper tank: a lapped lid plate with a bolted rim, the riveted front below, a manhole hatch with bolts at the middle of the run
  K.push(mk('copper_tank_lid', 'Copper tank, lid and manhole', 26, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [2.6, 2.4, 1.8, 1.2], CU); fillR(img, 0, W, 4, [3, 0.6], CU);
    for (let y = 6; y < 25; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(CU, 1.8 - (y - 6) / 19 * 1.2 + (x % 16 > 13 ? 0.6 : 0)));
    for (let x = 0; x < W; x++) { img.px(x, 13, CU[0]); img.px(x, 14, idx(CU, 2.6)); }
    T((x0, role, t) => { for (const x of [x0 + 2, x0 + 8]) bolt(img, x, 7, CU, 3.2); bolt(img, x0 + 2, 15, CU, 3.2); bolt(img, x0 + 12, 19, CU, 3.2); for (let j = 8; j < 11 + (t % 3) * 2; j++) img.px(x0 + 3, j, VG[1]);
      if (role === 'c' || role === 's' || (role === 'w' && false)) { ball(img, x0 + 8, 16, 5, (l, d) => (d > 0.8 ? idx(BZ, 1.4 + (l > 0 ? 1.4 : 0)) : idx(CU, 1.4 + (l > 0.3 ? 1 : l < -0.3 ? -0.8 : 0)))); for (const [a, b] of [[8, 11], [5, 14], [11, 14], [5, 18], [11, 18], [8, 21]]) bolt(img, x0 + a - 1 + 0, b - 1 + (b > 16 ? 0 : 0) + 0, BZ, 5); rc(img, x0 + 7, 15, 2, 2, BZ[5]); } });
  }));
  // 28. a row of alembic bodies: round copper cucurbits hanging from a rail, riveted at the shoulder, a short neck up into the rail
  K.push(mk('alembic_row', 'Copper alembic bodies hung from a rail', 25, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [2.8, 2.4, 1.8, 1.2], CU);
    T((x0, role, t) => { rc(img, x0 + 6, 4, 4, 3, (i, j) => idx(CU, i === 3 ? 3 : i === 0 ? 1 : 2.2)); rc(img, x0 + 5, 6, 6, 1, BZ[4]);
      ball(img, x0 + 7, 15, 7, (l, d, i, j) => { let c = d > 0.86 ? idx(CU, 0.4 + (l > 0.2 ? 0.8 : 0)) : idx(CU, 1 + (l > 0.55 ? 1.2 : l > 0.15 ? 0.6 : l < -0.4 ? -0.6 : 0)); if (j < -4 && Math.abs(i) < 5) c = idx(VG, 1.2 + (l > 0.3 ? 1 : 0)); if (j === -1 && Math.abs(i) < 6) c = idx(BZ, 3 + (i > 1 ? 1.4 : 0)); return c; });
      img.px(x0 + 4, 11, BZ[5]); img.px(x0 + 5, 11, BZ[4]); for (let j = 0; j < 4; j++) if (t % 2) img.px(x0 + 6, 20 + j, VG[1]); });
  }));
  // 29. a counter faced with glazed green tile: 8 px squares, an amber splash dried down two of them, a stone plinth
  K.push(mk('tile_counter', 'Tile-faced counter, splashed', 28, OL, (img, n, W, T) => {
    slab(img, n, [3.2, 2.8, 2.2, 1.4], BN, (x, y) => (x % 8 === 7 && y > 0 && y < 3 ? -1.2 : 0));
    for (let y = 4; y < 23; y++) for (let x = 0; x < W; x++) { const gx = x % 8, gy = (y - 4) % 8; let t = 2.1 + (gy === 0 ? 0.8 : gy === 7 ? -0.8 : 0) + (gx === 7 ? 0.5 : 0) + (hash(x >> 3, (y - 4) >> 3, 8) - 0.5) * 0.8; if (gx === 0 || gy === 7) t = 0.6; img.px(x, y, idx(VG, t)); }
    T((x0, role, t) => { if (t % 2 === 0) { for (let j = 5; j < 14 + (t % 4); j++) { img.px(x0 + 5, j, SL[1.6 | 0]); img.px(x0 + 6, j, SL[2]); } img.px(x0 + 5, 14 + (t % 4), SL[1]); rc(img, x0 + 4, 5, 4, 2, SL[2]); } });
    fillR(img, 0, W, 23, [3, 2.6, 2.4, 2, 1.4], ST); for (let x = 0; x < W; x++) img.px(x, 27, ST[0]);
  }));
  // 30. a granite block course with a relief on every block: a mortar and pestle, a flask, the bell
  K.push(mk('mortar_block', 'Granite blocks carved with the apparatus', 28, OL, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.6, 2], ST, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    const sh = [
      (x, y) => (Math.hypot((x - 7.5) / 6, (y - 8) / 5.5) < 1 && y > 8) || (y > 6 && y < 9 && x > 1 && x < 14) || (y > 12 && y < 15 && x > 4 && x < 11) || Math.hypot(x - 10 - (13 - y) * 0.5, 0) < 0.1 || (Math.abs(x - (8 + (8 - y) * 0.7)) < 1.4 && y < 8 && y > 0),
      (x, y) => ((x > 5 && x < 10 && y < 7) || (y >= 6 && Math.abs(x - 7.5) < 1 + (y - 6) * 0.9 && y < 15)),
      (x, y) => { const cx = Math.abs(x - 7.5); return (y < 3 ? false : y < 5 ? cx < 2 : y < 11 ? cx < 2 + (y - 5) * 0.55 : y < 14 ? cx < 5.5 + (y - 11) * 0.5 : false) || (y >= 14 && y < 15 && cx < 1.6); },
    ];
    for (let y = 4; y < 28; y++) for (let x = 0; x < W; x++) { const c = ((y - 4) / 12) | 0, jy = (y - 4) % 12 === 0, off = c % 2 ? 8 : 0, jx = (x + off) % 16 === 0; img.px(x, y, jx || jy ? ST[0] : idx(ST, 2.4 + (hash((x + off) >> 4, c, 5) - 0.5) * 0.6 - (y > 24 ? 0.6 : 0))); }
    T((x0, role, t) => { const m = sh[t % 3]; mask(img, x0, 6, 16, 14, (x, y) => m(x, y), (x, y) => { const nu = !m(x + 1, y - 1), nl = !m(x - 1, y + 1); return idx(ST, nu ? 5.4 : nl ? 0.8 : 3.8); });
      mask(img, x0, 6, 16, 14, (x, y) => !m(x, y) && (m(x + 1, y - 1)), () => ST[0]); });
  }));
  return K;
}
