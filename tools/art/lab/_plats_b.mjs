// The Laboratory's ledges, part B (10 standing: the workshop): stool_plank | apparatus_gantry | lead_sheet_shelf | brick_oven_shelf | bellows_plank | crate_stack | slate_bench | drying_rack | iron_landing | clamp_rail
import { mk, slab, fillR, rc, idx, hash, rng, E, WD, BZ, IR, HL, ST, VG, DP, EA, CU, SL, GN, IC, BN, DT, RG, GM, eyes, bolt, ball, cylH, cylV } from './_plats_kit.mjs';
import { HERO as HP } from '../palette.mjs';
const OL = EA[0], LE = HP.leather;
const dline = (img, x0, y0, x1, y1, f) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) img.px(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), f(i / n)); };
export function partB() {
  const K = [];
  // 11. a long plank laid across a row of three-legged stools: the round seat under it, splayed legs, a ring brace
  K.push(mk('stool_plank', 'Plank laid across three-legged stools', 30, OL, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3, 1.6], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0));
    T((x0) => { rc(img, x0 + 2, 4, 12, 3, (i, j) => idx(WD, j === 0 ? 3.6 : j === 2 ? 1.2 : 2.6 + (i > 9 ? 0.8 : 0)));
      dline(img, x0 + 4, 7, x0 + 2, 29, (f) => WD[2]); dline(img, x0 + 5, 7, x0 + 3, 29, (f) => WD[3]); dline(img, x0 + 10, 7, x0 + 12, 29, (f) => WD[4]); dline(img, x0 + 11, 7, x0 + 13, 29, (f) => WD[5]);
      dline(img, x0 + 8, 7, x0 + 8, 26, (f) => WD[1]); rc(img, x0 + 3, 18, 10, 2, (i, j) => idx(WD, j === 0 ? 3.4 : 1.4)); });
  }));
  // 12. an apparatus gantry: an iron girder, flanges top and bottom, a riveted Warren web between
  K.push(mk('apparatus_gantry', 'Riveted iron gantry girder', 25, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 3.8, 3, 2], IR); fillR(img, 0, W, 21, [3, 2.4, 1.4, 0.6], IR);
    for (let y = 4; y < 21; y++) for (let x = 0; x < W; x++) img.px(x, y, DP[0]);
    T((x0, role, t) => { const a = (f) => idx(IR, 2.2 + f * 1.6); dline(img, x0, 20, x0 + 8, 4, (f) => idx(IR, 2.2 + f)); dline(img, x0 + 1, 20, x0 + 9, 4, (f) => idx(IR, 3.4 + f)); dline(img, x0 + 8, 4, x0 + 16, 20, (f) => idx(IR, 3.4 - f)); dline(img, x0 + 9, 4, x0 + 17, 20, (f) => idx(IR, 4 - f));
      bolt(img, x0 + 7, 5, IR, 4.4); bolt(img, x0 + 7, 19, IR, 3.6); rc(img, x0 + 15, 4, 2, 17, IR[2]); });
    for (let y = 4; y < 21; y++) { img.px(0, y, IR[2]); img.px(1, y, IR[4]); img.px(W - 2, y, IR[4]); img.px(W - 1, y, IR[2]); }
  }));
  // 13. a lead-sheet shelf: sheet lead rolled over a timber edge, laid on oak bearers
  K.push(mk('lead_sheet_shelf', 'Lead-sheet shelf on oak bearers', 15, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.6, 4, 3.4], ST); cylH(img, 0, W, 3, 5, ST, 3.2, false); for (let x = 0; x < W; x++) img.px(x, 8, ST[1]);
    T((x0, role, t) => { for (const dx of [2, 10]) { rc(img, x0 + dx, 9, 4, 6, (i, j) => idx(WD, j === 0 ? 1 : i === 0 ? 2 : i === 3 ? 4 : 3)); } bolt(img, x0 + 8, 1, ST, 3.4); img.px(x0 + 4, 5, ST[5]); img.px(x0 + 12, 4, ST[5]); });
    for (let x = 2; x < W - 4; x++) if (hash(x >> 3, 2, 3) < 0.3) img.px(x, 6, BN[0]);
  }));
  // 14. an oven shelf: a firebrick course on top, then brick with a baker's arch to the mouth of each oven, soot over every arch
  K.push(mk('brick_oven_shelf', 'Oven shelf of firebrick with arched mouths', 32, OL, (img, n, W, T) => {
    slab(img, n, [2.8, 2.4, 1.8, 1], GM, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 4; y < 32; y++) for (let x = 0; x < W; x++) { const c = ((y - 4) / 7) | 0, off = (c % 2) * 8, jx = (x + off) % 16 === 0, jy = (y - 4) % 7 === 0; img.px(x, y, jx || jy ? DT[1] : idx(GM, 1.6 + hash((x + off) >> 4, c, 5) * 0.8 - (y > 26 ? 0.8 : 0))); }
    T((x0) => { for (let y = 12; y < 30; y++) { const r = Math.max(0, 5.4 - (y < 17 ? 5.4 - Math.hypot(0, y - 17) * 0 : 0)); for (let x = 0; x < 11; x++) { const cx = x - 5, top = 13 + (Math.abs(cx) > 2 ? (Math.abs(cx) - 2) * 1.6 : 0); if (y >= top) img.px(x0 + 3 + x, y, y < top + 1.5 ? IR[3] : idx(DP, 0.5 + (y > 26 ? 0.8 : 0))); } }
      rc(img, x0 + 3, 30, 11, 2, IR[2]); img.px(x0 + 8, 12, IR[5]); });
  }));
  // 15. a plank over bellows: a pair of hand bellows lying under it, boards and a leather gusset, an iron nozzle at the east
  K.push(mk('bellows_plank', 'Plank over lying bellows', 24, OL, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3, 1.6], WD, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0));
    T((x0, role, t) => { rc(img, x0 + 1, 6, 13, 3, (i, j) => idx(WD, j === 0 ? 3.4 : j === 2 ? 1 : 2.4 + (i > 11 ? 0.8 : 0))); rc(img, x0 + 1, 18, 13, 3, (i, j) => idx(WD, j === 0 ? 2.6 : j === 2 ? 0.8 : 2 + (i > 11 ? 0.6 : 0)));
      for (let j = 9; j < 18; j++) { const fold = ((j - 9) % 3); for (let i = 0; i < 12; i++) img.px(x0 + 2 + i, j, idx(DT, 2.6 + (fold === 0 ? 1.2 : fold === 2 ? -1.2 : 0) - (i < 1 ? 0.8 : 0) + (i > 10 ? 0.4 : 0))); }
      rc(img, x0 + 14, 11, 2, 4, (i, j) => idx(IR, 3.4 + (j === 0 ? 1.4 : 0))); bolt(img, x0 + 2, 7, IR, 3.4); });
  }));
  // 16. a stack of two crates: slatted oak, iron corner straps, a stencilled diamond, wood-wool poking between the slats
  K.push(mk('crate_stack', 'Two crates stacked', 34, OL, (img, n, W, T) => {
    T((x0, role, t) => { for (const [y0, hh] of [[0, 17], [17, 17]]) { const topc = y0 === 0;
      for (let y = 0; y < hh; y++) for (let x = 0; x < 16; x++) { let v = 3 + (x === 15 ? 1 : 0); const slat = y % 5 === 4; if (y === 0) v = topc ? 4.8 : 3.8; else if (slat) v = 1.2; else if (y < 2 && !topc) v += 0.6; img.px(x0 + x, y0 + y, idx(WD, v - (y > hh - 3 ? 0.6 : 0) + (hash(x + t * 3, y0 + (y / 5 | 0), 5) < 0.2 ? -0.5 : 0))); }
      rc(img, x0, y0, 3, hh, (i, j) => (j === 0 && topc ? IR[4.4 | 0] : idx(IR, i === 0 ? 2 : i === 2 ? 4 : 3))); rc(img, x0 + 13, y0, 3, hh, (i, j) => idx(IR, i === 0 ? 2 : i === 2 ? 4 : 3)); bolt(img, x0 + 0, y0 + 4, IR, 4.4); bolt(img, x0 + 14, y0 + 4, IR, 4.4);
      if (hash(t, y0, 6) < 0.5) { for (let k = 0; k < 4; k++) img.px(x0 + 6 + k, y0 + 7, idx(RG, 2.6 + (k % 2))); img.px(x0 + 7, y0 + 8, RG[1]); }
      for (let k = 0; k < 3; k++) { img.px(x0 + 8, y0 + 10 + k, idx(DT, 2)); img.px(x0 + 6 + k * 2 - k, y0 + 10 + k, idx(DT, 2)); } // a stencilled diamond
      img.px(x0 + 8, y0 + 9, DT[2]); img.px(x0 + 7, y0 + 10, DT[2]); img.px(x0 + 9, y0 + 10, DT[2]); img.px(x0 + 8, y0 + 11, DT[2]); } });
    rc(img, 0, 0, W, 1, (i) => idx(WD, 4.8 - (i % 16 < 3 || i % 16 > 12 ? 1.4 : 0)));
  }));
  // 17. a slate bench: a thick slate slab with an acid-pitted front face, on brick piers at the ends (a pier under the middle of a long one)
  K.push(mk('slate_bench', 'Slate-topped bench on brick piers', 30, OL, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.6, 2, 1.6, 1], ST, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    T((x0, role, t) => { for (let k = 0; k < 2; k++) { const px = x0 + 2 + ((t * 5 + k * 7) % 11), py = 2 + k * 2; img.px(px, py, ST[0]); img.px(px + 1, py, ST[1]); img.px(px - 1, py, ST[5]); }
      const pier = (xa) => { for (let y = 6; y < 30; y++) for (let x = 0; x < 6; x++) { const c = ((y - 6) / 6) | 0, jx = (x + (c % 2) * 3) % 6 === 0, jy = (y - 6) % 6 === 0; img.px(xa + x, y, jx || jy ? EA[0] : idx(EA, 2.4 + (x > 3 ? 0.8 : 0) - (y > 24 ? 0.8 : 0))); } };
      if (role === 'w' || role === 's') pier(x0 + 1); if (role === 'e' || role === 's') pier(x0 + 9); if (role === 'c') pier(x0 + 5); });
    for (let x = 0; x < W; x += 16) img.px(x + 7, 6, EA[0]);
  }));
  // 18. a drying rack: an oak pole with herb bunches tied upside down, green and brown, the stems bound with twine
  K.push(mk('drying_rack', 'Herb-drying pole with hung bunches', 30, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.4, 4, 3, 1.4], WD, 0);
    T((x0, role, t) => { for (let k = 0; k < 2; k++) { const cx = x0 + 4 + k * 8, r = rng(t * 11 + k * 3 + n), len = 15 + Math.floor(r() * 9), dry = r() < 0.4; const R = dry ? RG : GN, b = dry ? 2 : 2.6;
      rc(img, cx, 4, 1, 3, RG[2]); rc(img, cx - 1, 7, 3, 1, RG[3]);
      for (let j = 0; j < len; j++) { const w = 1 + Math.min(5, Math.floor(j * 0.5)) - (j > len - 4 ? Math.floor((j - (len - 4)) * 1.2) : 0); for (let i = 0; i < Math.max(1, w); i++) { const px = cx - (w >> 1) + i; img.px(px, 8 + j, idx(R, b + (i >= w - 1 ? 1 : i === 0 ? -0.8 : 0) + (hash(px, j, t + k) < 0.2 ? -0.6 : 0) - (j > len - 5 ? 0.6 : 0))); } } } });
    T((x0, role) => { if (role === 'w' || role === 's') rc(img, x0, 1, 2, 29, (i) => WD[2 + i * 1.5]); if (role === 'e' || role === 's') rc(img, x0 + 14, 1, 2, 29, (i) => WD[3 + i]); });
  }));
  // 19. an iron stair landing: a flanged plate, riveted, a channel under it and knee braces to the wall
  K.push(mk('iron_landing', 'Iron landing plate with knee braces', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.4, 3.6, 3, 2.6], IR); for (let x = 0; x < W; x++) img.px(x, 4, IR[1]); fillR(img, 0, W, 5, [3, 2.6, 2.2, 1.6, 0.8], IR);
    T((x0, role) => { bolt(img, x0 + 3, 1, IR, 3.8); bolt(img, x0 + 11, 1, IR, 3.8); for (let x = 2; x < 14; x += 4) img.px(x0 + x, 6, IR[4]); });
    T((x0, role) => { if (role === 'w' || role === 's' || role === 'c') { dline(img, x0 + 3, 10, x0 + 3, 21, (f) => IR[2]); dline(img, x0 + 4, 10, x0 + 4, 21, (f) => IR[4]); for (let j = 0; j < 10; j++) { img.px(x0 + 4 + j, 10 + j, IR[2]); img.px(x0 + 5 + j, 10 + j, IR[3]); } }
      if (role === 'e' || role === 's') { dline(img, x0 + 12, 10, x0 + 12, 21, (f) => IR[2]); dline(img, x0 + 11, 10, x0 + 11, 21, (f) => IR[4]); for (let j = 0; j < 10; j++) { img.px(x0 + 11 - j, 10 + j, IR[2]); img.px(x0 + 10 - j, 10 + j, IR[3]); } } });
  }));
  // 20. a rail of retort clamps: a round iron rail, a bosshead and clamp on a rod over each tile, holding an empty flask of green glass
  K.push(mk('clamp_rail', 'Rail of retort clamps holding flasks', 28, OL, (img, n, W, T) => {
    cylH(img, 0, W, 0, 4, IR, 3, false); img.d.fill; for (let x = 0; x < W; x++) img.px(x, 0, IR[4.6 | 0]);
    T((x0, role, t) => { rc(img, x0 + 6, 4, 4, 4, (i, j) => idx(BZ, j === 0 ? 5 : i === 3 ? 5 : i === 0 ? 2 : 3.6)); bolt(img, x0 + 7, 5, BZ, 6); rc(img, x0 + 7, 8, 2, 4, (i) => IR[3 + i]);
      rc(img, x0 + 4, 11, 8, 2, (i, j) => idx(BZ, j === 0 ? 5 : 2.6)); const R = GN;
      rc(img, x0 + 7, 13, 2, 3, (i) => idx(R, 2 + i)); ball(img, x0 + 8 - 1, 22, 5, (l, d) => (d > 0.84 ? idx(R, 1.4 + (l > 0 ? 1.4 : 0)) : idx(R, 0.4 + (l > 0.5 ? 1.4 : 0) + (d < 0.4 ? -0.4 : 0)))); img.px(x0 + 9, 19, R[5]); img.px(x0 + 10, 20, R[4]); });
  }));
  return K;
}
