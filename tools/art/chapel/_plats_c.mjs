// The Chapel's ledges, part C: ten of glass, iron, brass and the ruined chapel (a sill of glass, a hurdle screen, wreckage, roots).
import { mk, slab, fillR, fn, bx, idx, hash, MB, ST, BZ, IR, WD, GD, CP, GL, GRd, GG, EA, GR, LF, BK, TOPM, TOPW, TOPI, TOPS, rnd, rc } from './_plats_kit.mjs';
const jt = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0), mark = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0);

export function partC() {
  const kinds = [];
  // 21. a wide stone sill with the foot of a lancet window under it: coloured quarries in blue, gold and red between lead
  kinds.push(mk('glass_sill', 'Window sill over stained quarries', 26, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [5, 3, 2], MB);
    fn(img, 0, 9, W, 25, (x, y, i, j) => { const p = x / 4 + y / 6, q = x / 4 - y / 6, fp = ((p / 2) % 1 + 1) % 1, fq = ((q / 2) % 1 + 1) % 1; if (fp < 0.13 || fq < 0.13) return idx(IR, 1);
      const I = Math.floor(p / 2), J = Math.floor(q / 2), k = (I + 2 * J + 100) % 5; return k === 0 ? idx(GG, 3) : k === 3 ? idx(GRd, 3) : idx(GL, 3 + (hash(I, J, 3) < 0.4 ? 1 : 0)); });
    for (let y = 9; y < 25; y++) { img.px(0, y, MB[6]); img.px(1, y, MB[4]); img.px(W - 1, y, MB[2]); img.px(W - 2, y, MB[3]); }
    fillR(img, 0, W, 24, [5, 3], MB);
  }));

  // 22. a wrought iron hurdle screen: a flat top bar, uprights, and C-scrolls between them (nothing rises over the walking line)
  kinds.push(mk('iron_hurdle_screen', 'Wrought-iron hurdle screen', 28, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], IR, (x, y) => (x % 16 === 15 ? -1 : 0));
    fn(img, 0, 5, W, 26, (x, y, i, j) => { const lx = x % 8; if (lx === 3 || lx === 4) return idx(IR, lx === 3 ? 4 : 2); const cx = (lx < 3 ? 0 : 8) + (lx < 3 ? 0 : 0); return null; });
    T((x0) => { for (const sx of [0, 8]) for (let k = 0; k < 8; k++) { const a = k * 0.8; img.px(x0 + sx + 1 + Math.round(2 + Math.cos(a) * 2.2), 10 + Math.round(4 + Math.sin(a) * 4), IR[4]); img.px(x0 + sx + 6 - Math.round(2 + Math.cos(a) * 2.2) + 0, 20 + Math.round(1 + Math.sin(a) * 2), IR[3]); } });
    fillR(img, 0, W, 25, [4, 3, 1], IR);
    for (let x = 3; x < W; x += 8) for (let y = 5; y < 25; y++) { img.px(x, y, IR[y % 9 === 4 ? 5 : 4]); img.px(x + 1, y, IR[2]); }
  }));

  // 23. a brass communion rail: an oak handrail, turned brass balusters each carrying a small lily boss, a plinth rail below
  kinds.push(mk('brass_rail_lilies', 'Communion rail with brass balusters', 24, WD[0], (img, n, W, T) => {
    slab(img, n, TOPW, WD, mark); fillR(img, 0, W, 6, [3, 1], WD);
    const prof = [1.5, 2, 2.4, 2, 1.4, 1.4, 2.6, 3.2, 3.2, 2.4, 1.6, 1.4, 2, 2];
    for (let cx = 4; cx < W; cx += 8) prof.forEach((hw, j) => { for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (2 * hw); img.px(x, 8 + j, idx(BZ, 2 + (u > 0.6 ? 2 : u > 0.3 ? 1 : 0) - (j === 0 ? 1 : 0))); } });
    fillR(img, 0, W, 22, [4, 3, 1], WD);
  }));

  // 24. a stone shelf held on two wrought brackets, with an unlit glass lantern hung from the scroll of each
  kinds.push(mk('lantern_bracket_shelf', 'Shelf on iron brackets with lanterns', 30, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    T((x0, role) => { if (n > 2 && role === 'm') return; const cx = x0 + 8;
      for (let y = 7; y < 12; y++) img.px(cx, y, IR[3]); rc(img, cx - 1, 7, 3, 1, IR[4]);
      for (let k = 0; k < 7; k++) { img.px(cx + k, 7 + Math.floor(k / 3) * 1, IR[3]); }
      rc(img, cx - 3, 12, 7, 2, IR[3]); rc(img, cx - 3, 12, 7, 1, IR[5]);
      for (let y = 14; y < 25; y++) for (let x = cx - 3; x < cx + 4; x++) { const e = x === cx - 3 || x === cx + 3 || y === 24; img.px(x, y, e ? IR[2] : idx(GL, 1 + (x > cx ? 1 : 0))); }
      rc(img, cx - 3, 25, 7, 2, IR[2]); img.px(cx, 27, IR[1]); });
  }));

  // 25. a stone balcony pierced with flowing mouchettes, a hollow moulding under the slab
  kinds.push(mk('tracery_balcony', 'Balcony of pierced mouchettes', 30, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2, 5], MB);
    fn(img, 0, 9, W, 27, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5, v = y - 18; if (lx === 0 || lx === 15) return idx(MB, lx ? 6 : 3);
      const flame = Math.abs(u - Math.sin((v + 9) * 0.3) * 2.2 * (1 - Math.abs(v) / 11)) < 3.2 * (1 - Math.abs(v) / 9.5) && Math.abs(v) < 9; return flame ? idx(MB, u < -1 ? 1 : 0) : idx(MB, 5 + (v < -6 ? -1 : 0) + (u > 4 ? 1 : 0)); });
    fillR(img, 0, W, 27, [5, 3, 2], MB);
  }));

  // 26. a bank of the churchyard: yew roots gripping a mound, the top a dark packed earth with moss
  kinds.push(mk('yew_root_bank', 'Mound held by yew roots', 32, EA[0], (img, n, W, T) => {
    fn(img, 0, 0, W, 9, (x, y, i, j) => idx(EA, [4, 4, 3, 3, 3, 2, 2, 2, 1][j] + (hash(x >> 3, y, 4) < 0.15 ? -1 : 0)));
    for (let x = 0; x < W; x++) if (hash(x >> 2, 1, 5) < 0.5) { img.px(x, 0, GR[2]); if (x % 4 < 3) img.px(x, 1, GR[1]); }
    fn(img, 0, 9, W, 30, (x, y, i, j) => idx(EA, 2 - (j > 14 ? 1 : 0) + (hash(x >> 2, y >> 2, 9) < 0.2 ? 1 : 0)));
    for (let x0 = 3; x0 < W; x0 += 11) { const dir = ((x0 / 11) | 0) % 2 ? -1 : 1; for (let k = 0; k < 24; k++) { const x = x0 + Math.round(Math.sin(k * 0.35) * 3 * dir) + Math.floor(k / 8) * dir, y = 5 + k; for (let t = 0; t < 3 - (k > 14 ? 1 : 0); t++) img.px(x + t, y, idx(BK, 3 + (t === 2 ? 1 : t === 0 ? -1 : 0))); } }
    fillR(img, 0, W, 30, [1, 0], EA);
  }));

  // 27. a lead-covered roof walk: lead sheets with standing rolls, a timber eaves board and rafter ends below
  kinds.push(mk('leaded_roof_walk', 'Lead roof walk with rolls', 20, ST[0], (img, n, W, T) => {
    fn(img, 0, 0, W, 6, (x, y, i, j) => idx(ST, [5, 5, 4, 4, 3, 3][j] + ((x % 16 === 7 || x % 16 === 8) && j > 0 ? 1 : 0) + (x % 16 === 15 ? -1 : 0)));
    fn(img, 0, 6, W, 11, (x, y, i, j) => idx(WD, 3 + (j === 0 ? 1 : j > 3 ? -1 : 0) + (x % 16 === 15 ? -1 : 0)));
    for (let x = 4; x < W; x += 16) fn(img, x, 11, x + 5, 19, (px, y, i, j) => idx(WD, 3 + (i === 4 ? 1 : i === 0 ? -1 : 0) - (j > 5 ? 1 : 0)));
    fillR(img, 0, W, 11, [2, 1], WD);
  }));

  // 28. a barricade of toppled pews: one bench on its side, a split seat board, a broken back rail across it
  kinds.push(mk('pew_barricade', 'Toppled pews piled up', 36, WD[0], (img, n, W, T) => {
    slab(img, n, TOPW, WD, (x, y) => (hash(x >> 2, y, 4) < 0.1 ? -1 : 0)); fillR(img, 0, W, 6, [3, 2], WD);
    fn(img, 0, 8, W, 20, (x, y, i, j) => { const lx = x % 32; if (lx < 3) return idx(WD, 2); return idx(WD, 3 + (j % 6 === 0 ? -2 : 0) + (hash(x >> 3, j, 3) < 0.2 ? -1 : 0)); });
    for (let x = 3; x < W - 3; x += 14) for (let y = 20; y < 36; y++) { const d = x + Math.floor((y - 20) * 0.45), w = 3 - (y > 30 ? 1 : 0); for (let k = 0; k < w; k++) img.px(d + k, y, idx(WD, 3 + (k === w - 1 ? 1 : -1 * (k === 0 ? 1 : 0)))); }
    for (let x = 0; x < W; x += 9) { const l = 3 + (x % 5); for (let y = 20; y < 20 + l; y++) img.px(x, y, idx(WD, 2)); }
    fillR(img, 0, W, 31, [2, 1], WD);
  }));

  // 29. fallen voussoirs of a chapel arch: wedge stones laid side by side, each joint radiating from a point far below
  kinds.push(mk('fallen_voussoirs', 'Fallen arch voussoirs', 26, MB[0], (img, n, W, T) => {
    fn(img, 0, 0, W, 25, (x, y, i, j) => { const lx = (x + (j > 12 ? 4 : 0)) % 16, edge = lx === 0 || lx === 15; const k = Math.floor((x + (j > 12 ? 4 : 0)) / 16);
      if (j < 6) return idx(MB, [7, 6, 5, 5, 4, 3][j] + (lx === 15 ? -2 : 0)); return idx(MB, edge ? 2 : 4 + (hash(k, j >> 3, 7) < 0.3 ? -1 : 0) + (lx > 11 ? 1 : 0) - (j > 20 ? 1 : 0)); });
    fillR(img, 0, W, 25, [3, 2], MB);
    for (let x = 6; x < W; x += 16) for (let j = 8; j < 14; j++) img.px(x + (j >> 2), 6 + j, MB[2]);
  }));

  // 30. a cemetery wall's coping: a pale cap on dry-laid rubble, lichen on the north side, a leaning stone at the foot
  kinds.push(mk('cemetery_coping', 'Cemetery wall with coping', 22, MB[0], (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 1], MB);
    fn(img, 0, 8, W, 21, (x, y, i, j) => { const row = (j / 4) | 0, off = row % 2 ? 6 : 0, lx = (x + off) % 12, ed = lx === 11 || j % 4 === 3; const k = Math.floor((x + off) / 12); return ed ? idx(ST, 1) : idx(ST, 3 + (hash(k, row, 5) < 0.3 ? 1 : 0) + (lx > 8 ? 1 : 0) + (j % 4 === 0 ? 1 : 0)); });
    for (let x = 2; x < W - 4; x += 13) { const L = 4 + (x % 5); for (let k = 0; k < L; k++) { img.px(x + k, 8, GR[2]); if (k > 0 && k < L - 1) img.px(x + k, 9, GR[1]); } }
    fillR(img, 0, W, 20, [2, 1], ST);
  }));
  return kinds;
}
