// The Aqueduct's ledges, part A (10 standing, in cut stone): sluice_sill | spillway_lip | pier_cap | mooring_ring_ledge | mossy_corbel | keystone_bracket | weir_crest | lime_shelf | buttress_step | broken_haunch
import { mk, slab, fillR, rc, gl, idx, hash, ST, DP, WT, MS, IC, GR, WX, MB, IR, RU, TOPS, joint, wband, bolt, moss, drip, cylH } from './_plats_kit.mjs';
const OL = ST[0];
export function partA() {
  const K = [];
  // 1. a sluice sill: a stone sill over a face of ashlar, a vertical gate slot cut in every tile with an iron slide lowered part way into it by its lifting lugs
  K.push(mk('sluice_sill', 'Sluice sill with a gate slot and slide', 26, OL, (img, n, W, T) => {
    slab(img, n, TOPS, ST, joint);
    T((x0, role, t) => { for (let y = 5; y < 26; y++) for (let x = 0; x < 16; x++) { const j = (y - 5) % 7, lx = (x + (((y - 5) / 7 | 0) + t) % 2 * 8) % 16;
        let c = idx(ST, j === 6 || lx === 15 ? 1.2 : 3.8 + (j === 0 ? 0.6 : 0) + (x > 12 ? 0.4 : 0));
        if (x >= 4 && x < 12) { c = idx(ST, x === 4 || x === 5 ? 5 : x === 11 ? 1.6 : 4.2) ; if (x >= 6 && x < 10) c = y >= 22 ? (y === 22 ? IC[3] : idx(WT, y % 2 ? 2 : 1)) : idx(DP, x === 6 ? 0.2 : 0.8); }
        img.px(x0 + x, y, c); }
      rc(img, x0 + 5, 5, 6, 13, (i, j) => idx(IR, j === 0 ? 4.8 : j === 12 ? 1 : i === 5 ? 4.2 : i === 0 ? 1.6 : 3)); rc(img, x0 + 6, 3 + 2, 4, 1, IR[5]);
      bolt(img, x0 + 6, 8, IR, 4.4); bolt(img, x0 + 6, 13, IR, 4.4);
      for (let j = 0; j < 5; j++) img.px(x0 + 8, 18 + j, j < 2 ? IC[2] : IC[3]); });
  }));
  // 2. the lip of a spillway trough: stone, with iron caps closing its ends, a weep of lime and weed under the spill
  K.push(mk('spillway_lip', 'Spillway trough lip with iron end caps', 17, OL, (img, n, W, T) => {
    slab(img, n, [6, 5.4, 4.6, 3.4, 2.2], ST, joint);
    fillR(img, 0, W, 5, [1.2, 1.2, 3, 3.4, 3.4, 3.4, 3, 3, 3, 2.6, 2.6, 2, 1], ST);
    T((x0, role, t) => { if (role === 'm' || role === 'c' || role === 'w') for (let j = 5; j < 15; j++) { img.px(x0 + 15, 5 + j - 5, idx(ST, 1.4)); }
      const wx = x0 + 5 + (t % 3) * 2; for (let j = 0; j < 7 + (t % 2) * 3; j++) { img.px(wx, 7 + j, idx(ST, 1.8)); img.px(wx + 1, 7 + j, idx(ST, 2.2)); } img.px(wx, 5, WX[1]); img.px(wx + 1, 5, WX[0]);
      if (t % 2) for (let i = 0; i < 4; i++) img.px(x0 + 9 + i, 15, idx(GR, 2.6 + (i === 3 ? 0.6 : 0))); });
    for (const [x, d] of [[0, 1], [W - 4, -1]]) if (n > 0) { if (x === 0 || x > 0) rc(img, x, 1, 4, 16, (i, j) => idx(IR, j === 15 ? 0.4 : j === 0 ? 4.6 : (d > 0 ? (i === 3 ? 4 : 2.4) : (i === 0 ? 2 : i === 3 ? 4.6 : 3.2))));
      for (const y of [4, 10]) { img.px(x + 1, y, IR[5]); img.px(x + 2, y, IR[4]); img.px(x + 1, y + 1, IR[1]); for (let j = 0; j < 4; j++) img.px(x + 1, y + 2 + j, RU[j < 2 ? 1 : 0]); } }
  }, { }));
  // 3. a pier carries the cap: a coping, a moulding and a square pier of coursed ashlar under each tile, the dark water in the gaps
  K.push(mk('pier_cap', 'Coping over square piers', 30, OL, (img, n, W, T) => {
    slab(img, n, TOPS, ST, joint); fillR(img, 0, W, 5, [5, 2.4, 3.6, 1], ST);
    T((x0, role, t) => { for (let y = 9; y < 30; y++) for (let x = 0; x < 16; x++) { const inP = x >= 3 && x < 13; let c;
        if (inP) { const j = (y - 9) % 7, lx = x - 3; c = idx(ST, j === 6 ? 1.2 : 4 + (j === 0 ? 0.7 : 0) + (lx === 9 ? 0.8 : lx === 0 ? -0.6 : 0) + (hash(t, (y - 9) / 7 | 0, 3) < 0.25 ? -0.5 : 0)); if (y > 26) c = idx(ST, 1.4 + (lx === 9 ? 0.6 : 0)); if (y === 25) c = WX[0]; if (y === 26) c = WX[1]; }
        else { c = y >= 25 ? (y === 25 ? IC[3] : idx(WT, y % 2 ? 2 : 1)) : idx(DP, x > 12 ? 1.4 : 0.6); }
        img.px(x0 + x, y, c); }
      if (hash(t, 1, 8) < 0.7) moss(img, x0 + 4, 9, 5); for (let j = 0; j < 5; j++) img.px(x0 + 9, 20 + j, idx(GR, j < 2 ? 3 : 2)); });
  }));
  // 4. a quay wall ledge with an iron ring hung from a staple on its face, rust running from the staple
  K.push(mk('mooring_ledge', 'Quay ledge with a mooring ring', 25, OL, (img, n, W, T) => {
    slab(img, n, TOPS, ST, joint);
    T((x0, role, t) => { for (let y = 5; y < 25; y++) for (let x = 0; x < 16; x++) { const j = (y - 5) % 8, lx = (x + ((((y - 5) / 8) | 0) + t) % 2 * 8) % 16; let c = idx(ST, j === 7 || lx === 15 ? 1.2 : 3.6 + (j === 0 ? 0.8 : 0) + (lx === 14 ? 0.5 : 0) + (hash(t, y >> 3, 5) < 0.3 ? -0.5 : 0)); img.px(x0 + x, y, c); }
      const cx = x0 + 8, cy = 14; for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 3.2 && d < 4.4) img.px(cx + x, cy + y, idx(IR, 3 + (x > 0 && y < 0 ? 2 : 0) - (y > 1 ? 1.4 : 0))); }
      rc(img, cx - 1, 6, 3, 4, (i, j) => idx(IR, j === 0 ? 4.6 : i === 2 ? 4 : 2)); img.px(cx - 3, 8, IR[1]);
      for (let j = 0; j < 7; j++) { img.px(cx, 19 + j * 0 + (j > 5 ? 0 : 0), idx(RU, 1)); } img.px(cx - 1, 20, RU[0]); });
  }));
  // 5. a ledge on stepped corbels, moss on their lit tops, a drip from the lowest
  K.push(mk('mossy_corbel', 'Ledge on stepped mossy corbels', 26, OL, (img, n, W, T) => {
    slab(img, n, TOPS, ST, joint);
    T((x0, role, t) => { const steps = [[5, 9, 3, 13], [10, 14, 5, 11], [15, 21, 6, 10]];
      steps.forEach(([ya, yb, xa, xb], k) => { for (let y = ya; y <= yb; y++) for (let x = xa; x < xb; x++) { let tn = 4 + (y === ya ? 1.2 : 0) - (y === yb ? 1.4 : 0) + (x === xb - 1 ? 0.8 : x === xa ? -0.6 : 0); if (k > 0 && y === ya + 0) tn = 4.6; img.px(x0 + x, y, idx(ST, tn)); } if (hash(t, k, 4) < 0.8) moss(img, x0 + xa + 1, ya, xb - xa - 2); });
      for (let x = 2; x < 14; x++) img.px(x0 + x, 5, ST[1]);
      img.px(x0 + 4, 22, ST[2]); img.px(x0 + 4, 23, IC[3]); drip(img, x0 + 12, 14, 4, ST, 2);
      for (let j = 0; j < 6; j++) { img.px(x0 + 7, 22 + j * 0, ST[1]); } });
  }));
  // 6. a bracket of keystones: each a tapering wedge with a bell cut in its face, flanked by half-wedges of the arch ring
  K.push(mk('keystone_bracket', 'Ledge on keystone brackets', 27, OL, (img, n, W, T) => {
    slab(img, n, TOPS, ST, joint);
    T((x0, role, t) => { for (let y = 5; y < 20; y++) { const hw = 4 - Math.floor((y - 5) / 5), x1 = 8 - hw, x2 = 8 + hw;
        for (let x = x1; x < x2; x++) img.px(x0 + x, y, idx(ST, 4.8 + (x === x2 - 1 ? 0.8 : x === x1 ? -0.6 : 0) + (y === 5 ? 0.6 : 0) + (y === 19 ? -1.4 : 0)));
        for (const s of [-1, 1]) { const fy = 5 + (y - 5); if (y < 14) { const w2 = 4 - Math.floor((y - 5) / 3); for (let i = 0; i < w2; i++) { const x = s < 0 ? 0 + i : 15 - i; if (s < 0 ? x < x1 - 1 : x > x2) img.px(x0 + x, y, idx(ST, 3.6 + (i === 0 ? -0.6 : 0) + (s > 0 ? 0.6 : 0) + (y === 5 ? 0.5 : 0))); } } } }
      for (let y = 5; y < 14; y++) { img.px(x0 + 3, y, ST[1]); img.px(x0 + 12, y, ST[1]); }
      gl(img, x0 + 6, 8, '..aa..|.abba.|.abba.|abbbba|cccccc', { a: ST[6], b: ST[3], c: ST[1] }); img.px(x0 + 8, 13, ST[6]); drip(img, x0 + 8, 20, 4, ST, 2); });
  }));
  // 7. the crest of a weir: the water goes over the lip in two clean threads a tile, breaks to foam and runs on in bands
  K.push(mk('weir_crest', 'Weir crest, threads over the lip', 25, OL, (img, n, W, T) => {
    slab(img, n, [6, 5.4, 4.6, 3.4, 2.4], ST, joint);
    T((x0, role, t) => { for (let y = 5; y < 25; y++) for (let x = 0; x < 16; x++) { const j = (y - 5) % 8, lx = (x + (((y - 5) / 8 | 0) + t) % 2 * 8) % 16; img.px(x0 + x, y, idx(ST, y > 19 ? 1 : j === 7 || lx === 15 ? 1 : 3 + (x > 13 ? 0.5 : 0))); }
      for (let y = 5; y < 20; y++) { for (let i = 0; i < 4; i++) img.px(x0 + 6 + i, y, i === 0 ? MS[2] : i === 3 ? IC[3] : (y % 5 === 3 ? IC[3] : IC[4])); if (y % 5 === 3) img.px(x0 + 7, y, MB[4]); }
      for (let i = 4; i < 12; i++) img.px(x0 + i, 20, MB[i % 5 === 0 ? 4 : 5]); for (let i = 3; i < 13; i += 4) img.px(x0 + i, 19, MB[5]);
      wband(img, x0, x0 + 16, 21, 4, t + 1); });
  }));
  // 8. a shelf of rock with a beard of lime: the flowstone hangs under the slab in a curtain with stalactites of every length
  K.push(mk('lime_shelf', 'Rock shelf bearded with lime', 24, OL, (img, n, W, T) => {
    slab(img, n, [5.6, 5, 4.2, 3.4, 2.6], ST, joint);
    T((x0, role, t) => { for (let x = 0; x < 16; x++) { const d = 4 + Math.round(1.6 * Math.sin(((x + t * 5) / 7) * 2)); for (let y = 5; y < 5 + d; y++) img.px(x0 + x, y, idx(WX, y === 5 ? 1.2 : y > 4 + d - 2 ? 0.2 : 1 + (x > 11 ? 0.6 : 0) + (y % 3 === 0 ? 0.4 : 0))); }
      for (const [dx, h] of [[2, 3 + (t % 2)], [7, 4 - (t % 2)], [12, 3 + ((t + 1) % 2)]]) for (let j = 0; j < h; j++) { const hw = j < h - 1 ? 2 : 1; for (let i = -hw; i <= hw; i++) img.px(x0 + dx + i, 9 + j, i > 0 ? WX[2] : i < 0 ? WX[0] : WX[1]); } });
  }));
  // 9. a buttress seen in profile: two faces of coursed ashlar joined by a sloped set-off, tide-stained at the foot
  K.push(mk('buttress_step', 'Buttress with a sloped set-off', 34, OL, (img, n, W, T) => {
    slab(img, n, TOPS, ST, joint);
    T((x0, role, t) => { for (let y = 5; y < 34; y++) for (let x = 0; x < 16; x++) { let c;
        if (y >= 14 && y <= 17) c = y === 14 ? idx(ST, 6.2) : y === 15 ? idx(ST, 4.6) : y === 16 ? idx(ST, 3.4) : ST[1];
        else { const base = y < 14 ? 5 : 17, j = (y - base) % 8, lx = (x + ((((y - base) / 8) | 0) + t + (y < 14 ? 0 : 1)) % 2 * 8) % 16; c = idx(ST, j === 7 || lx === 15 ? 1.2 : (y < 14 ? 4 : 3.2) + (j === 0 ? 0.8 : 0) + (lx === 14 ? 0.4 : 0) + (hash(t, y >> 3, 6) < 0.25 ? -0.5 : 0)); if (y >= 28) c = idx(ST, 1.6 + (j === 7 || lx === 15 ? -0.6 : 0)); if (y === 27 || y === 28) c = y === 27 ? WX[0] : WX[1] === 0 ? 0 : idx(ST, 2); }
        img.px(x0 + x, y, c); }
      for (let x = 0; x < 16; x++) if (hash(x + t * 16, 2, 2) < 0.4) img.px(x0 + x, 29, idx(GR, 2.4)); });
  }));
  // 10. the springing of an arch that has lost its crown: a ring of wedge stones under the slab, the east end sheared off to the rubble core
  K.push(mk('broken_haunch', 'Broken arch haunch under the ledge', 29, OL, (img, n, W, T) => {
    slab(img, n, TOPS, ST, joint);
    T((x0, role, t) => { const brk = role === 'e' || role === 's';
      for (let y = 5; y < 14; y++) for (let x = 0; x < 16; x++) { const cut = brk && x > 9 - ((y * 5 + t) % 4) - (y > 9 ? 2 : 0); if (cut) continue; const bw = 8, lx = (x + (t % 2) * 3) % bw, j = y - 5;
          img.px(x0 + x, y, idx(ST, lx === 7 || j === 8 ? 1.2 : 4.4 + (j === 0 ? 0.6 : 0) + (lx === 6 ? 0.8 : 0) + (((x + (t % 2) * 3) / bw | 0) % 2 ? 0.5 : -0.2))); }
      if (brk) for (let y = 7; y < 20; y++) for (let x = 7; x < 16; x++) { const edge = 10 - ((y * 5 + t) % 4) - (y > 9 ? 2 : 0) + (y - 8) * 0.0; const lim = 9 - Math.floor((y - 7) * 0.7); if (x < lim + 2 && x > lim - 3 && y > 11 && hash(x, y, 3) < 0.42) img.px(x0 + x, y, idx(ST, 2.4 + (hash(x, y, 4) > 0.5 ? 1 : 0))); }
      for (let y = 14; y < 19; y++) for (let x = 0; x < 16; x++) { if (brk && x > 6) continue; const lx = (x + t * 5) % 8; img.px(x0 + x, y, idx(ST, y === 18 || lx === 7 ? 1.2 : 3.6 + (y === 14 ? 0.8 : 0) + (lx === 6 ? 0.5 : 0))); }
      if (role === 'w' || role === 's') for (let y = 5; y < 29; y++) for (let x = 0; x < 6; x++) img.px(x0 + x, y, idx(ST, y > 27 ? 1.2 : 4.2 + (x === 5 ? 0.8 : x === 0 ? -0.6 : 0) + ((y - 5) % 8 === 7 ? -2.6 : 0) + (y === 5 ? 0.6 : 0))); });
  }));
  return K;
}
